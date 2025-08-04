import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Task } from './task.schema';
import { UsersService } from '../users/users.service';
import { MailService } from '../mail/mail.service';

@Injectable()
export class TasksService {
  constructor(
    @InjectModel(Task.name) private taskModel: Model<Task>,
    private usersService: UsersService,
    private mailService: MailService,
  ) {}

  async createTask(userId: string, dto: { title: string, description: string }) {
    const user = await this.usersService.findById(userId);
    if (!user) throw new ForbiddenException();
    const task = new this.taskModel({ ...dto, user: user._id });
    const saved = await task.save();
    await this.mailService.sendTaskCreatedEmail(user.email, saved);
    return saved;
  }

  async getUserTasks(userId: string) {
    return this.taskModel.find({ user: userId }).exec();
  }

  async deleteTask(userId: string, taskId: string) {
    const task = await this.taskModel.findById(taskId).exec();
    if (!task) throw new NotFoundException();
    if (task.user.toString() !== userId) throw new ForbiddenException();
    await task.deleteOne();
    return { deleted: true };
  }
}
