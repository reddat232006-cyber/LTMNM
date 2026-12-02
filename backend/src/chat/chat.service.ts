import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Message, MessageDocument } from './schemas/message.schema';
import { Room, RoomDocument } from '../rooms/schemas/room.schema';

@Injectable()
export class ChatService {
  constructor(
    @InjectModel(Message.name) private messageModel: Model<MessageDocument>,
    @InjectModel(Room.name) private roomModel: Model<RoomDocument>,
  ) {}

  async createMessage(data: {
    roomId: string;
    senderName: string;
    senderRole: string;
    content: string;
  }): Promise<MessageDocument> {
    const msg = new this.messageModel(data);
    return msg.save();
  }

  async getMessagesByRoom(roomId: string): Promise<MessageDocument[]> {
    return this.messageModel.find({ roomId }).sort({ createdAt: 1 }).limit(100).exec();
  }

  // Gom nhóm các cuộc hội thoại theo phòng (Chủ trọ chỉ thấy phòng của chính mình, Admin thấy tất cả)
  async getConversations(userId?: string, userRole?: string) {
    const pipeline: any[] = [];

    if (userRole !== 'admin') {
      if (!userId || !Types.ObjectId.isValid(userId)) return [];
      const myRooms = await this.roomModel
        .find({ landlordId: new Types.ObjectId(userId) })
        .select('_id')
        .exec();
      const myRoomIds = myRooms.map((r) => String(r._id));
      if (myRoomIds.length === 0) return [];
      pipeline.push({ $match: { roomId: { $in: myRoomIds } } });
    }

    pipeline.push(
      { $sort: { createdAt: -1 } },
      {
        $group: {
          _id: '$roomId',
          lastMessage: { $first: '$content' },
          lastSender: { $first: '$senderName' },
          lastSenderRole: { $first: '$senderRole' },
          lastTime: { $first: '$createdAt' },
          messageCount: { $sum: 1 },
        },
      },
      { $sort: { lastTime: -1 } },
    );

    return this.messageModel.aggregate(pipeline);
  }
}
