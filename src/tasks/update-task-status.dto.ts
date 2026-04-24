/* eslint-disable @typescript-eslint/no-unsafe-call */
import { TaskStatus } from './task.model';
import { IsEnum, IsNotEmpty } from 'class-validator';

export class UpdateTaskStatusDto {
  @IsNotEmpty()
  @IsEnum(TaskStatus)
  status: TaskStatus;
}
