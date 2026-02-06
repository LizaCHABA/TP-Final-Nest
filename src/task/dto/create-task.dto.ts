import { IsNotEmpty, IsBoolean, IsDateString } from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

export class CreateTaskDto {
  @ApiProperty()
  @IsNotEmpty()
  title: string;

  @ApiProperty()
  @IsDateString()
  startedAt: Date;

  @ApiProperty()
  @IsBoolean()
  isCompleted: boolean;
}
