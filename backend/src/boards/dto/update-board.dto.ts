import { IsNotEmpty, IsString, IsOptional } from 'class-validator';

export class UpdateBoardDto {
  @IsString()
  @IsOptional()
  @IsNotEmpty()
  title?: string;
}
