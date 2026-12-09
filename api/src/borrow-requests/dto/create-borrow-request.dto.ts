import {
  IsArray,
  IsInt,
  IsDateString,
  ArrayMinSize,
} from 'class-validator';

export class CreateBorrowRequestDto {
  @IsArray()
  @ArrayMinSize(1)
  @IsInt({ each: true })
  bookIds: number[];

  @IsDateString()
  dueDate!: string;
}
