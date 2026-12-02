import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';
import { ChatService } from './chat.service';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class ChatGateway {
  @WebSocketServer()
  server: Server;

  constructor(
    private readonly chatService: ChatService,
    private readonly jwtService: JwtService,
  ) {}

  @SubscribeMessage('joinRoom')
  handleJoinRoom(@MessageBody() data: { roomId: string }, @ConnectedSocket() client: Socket) {
    if (data?.roomId) {
      client.join(`room_${data.roomId}`);
    }
    return { status: 'joined', roomId: data?.roomId };
  }

  @SubscribeMessage('sendMessage')
  async handleSendMessage(
    @MessageBody()
    data: {
      roomId: string;
      senderName: string;
      senderRole?: string;
      content: string;
      token?: string;
    },
    @ConnectedSocket() client: Socket,
  ) {
    if (!data?.roomId || !data?.content?.trim()) return;

    // Xác thực JWT để chống giả mạo vai trò Admin / Chủ trọ qua WebSocket
    let verifiedRole = 'guest';
    let verifiedName = (data.senderName || 'Khách thuê').trim().slice(0, 60);
    const rawToken = data.token || (client?.handshake?.auth?.token as string) || '';
    if (rawToken) {
      try {
        const payload = this.jwtService.verify(rawToken);
        if (payload?.role) verifiedRole = payload.role;
        if (payload?.fullName) verifiedName = payload.fullName;
      } catch {
        // Token không hợp lệ -> giữ vai trò guest, không cho giả mạo admin/landlord
      }
    }

    const saved = await this.chatService.createMessage({
      roomId: data.roomId,
      senderName: verifiedName,
      senderRole: verifiedRole,
      content: data.content.trim().slice(0, 1000),
    });

    this.server.to(`room_${data.roomId}`).emit('newMessage', saved);
    return saved;
  }
}
