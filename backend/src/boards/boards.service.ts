import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBoardDto } from './dto/create-board.dto';
import { UpdateBoardDto } from './dto/update-board.dto';

@Injectable()
export class BoardsService {
  constructor(private prisma: PrismaService) {}

  async create(createBoardDto: CreateBoardDto, userId: string) {
    return this.prisma.board.create({
      data: {
        ...createBoardDto,
        ownerId: userId,
      },
      include: {
        tasks: true,
      },
    });
  }

  async findAll(userId: string) {
    return this.prisma.board.findMany({
      include: {
        tasks: true,
      },
    });
  }

  async findOne(id: string) {
    const board = await this.prisma.board.findUnique({
      where: { id },
      include: {
        tasks: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
      },
    });

    if (!board) {
      throw new NotFoundException('Board not found');
    }

    return board;
  }

  async update(id: string, updateBoardDto: UpdateBoardDto, userId: string) {
    const board = await this.prisma.board.findUnique({
      where: { id },
    });

    if (!board) {
      throw new NotFoundException('Board not found');
    }

    if (board.ownerId !== userId) {
      throw new ForbiddenException('Only board owner can update the board');
    }

    return this.prisma.board.update({
      where: { id },
      data: updateBoardDto,
      include: {
        tasks: true,
      },
    });
  }

  async remove(id: string, userId: string) {
    const board = await this.prisma.board.findUnique({
      where: { id },
    });

    if (!board) {
      throw new NotFoundException('Board not found');
    }

    if (board.ownerId !== userId) {
      throw new ForbiddenException('Only board owner can delete the board');
    }

    return this.prisma.board.delete({
      where: { id },
    });
  }
}
