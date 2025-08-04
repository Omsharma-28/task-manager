import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { Task } from '../tasks/task.schema';

@Injectable()
export class MailService {
  constructor(private readonly mailerService: MailerService) {}

  async sendTaskCreatedEmail(email: string, task: Task) {
    await this.mailerService.sendMail({
      to: email,
      subject: `New Task Created: ${task.title}`,
      text: `Your task "${task.title}" has been created!\n\nDescription: ${task.description}`,
    });
  }
}
