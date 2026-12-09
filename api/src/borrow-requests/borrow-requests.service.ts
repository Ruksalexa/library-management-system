
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto.js';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto.js';
import { calculateFine } from './fine-calculator.js';
import { BorrowStatus } from '../generated/prisma/client.js';

@Injectable()
export class BorrowRequestsService {
  private readonly ratePerDay = 50;

  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const dueDate = new Date(dto.dueDate);

    if (Number.isNaN(dueDate.getTime()) || dueDate <= new Date()) {
      throw new BadRequestException('Please provide a valid future due date.');
    }

    const uniqueBookIds = [...new Set(dto.bookIds)];

    const books = await this.prisma.book.findMany({
      where: { id: { in: uniqueBookIds } },
    });

    if (books.length !== uniqueBookIds.length) {
      throw new NotFoundException('One or more books were not found.');
    }

    return this.prisma.$transaction(
      uniqueBookIds.map((bookId) =>
        this.prisma.borrowRequest.create({
          data: {
            userId,
            bookId,
            dueDate,
          },
          include: { book: true },
        }),
      ),
    );
  }

  async findAll() {
  return this.prisma.borrowRequest.findMany({
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
        },
      },
      book: true,
    },
    orderBy: { createdAt: 'desc' },
  });
}

  async findMine(userId: number) {
    return this.prisma.borrowRequest.findMany({
      where: { userId },
      include: { book: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateStatus(
    id: number,
    dto: UpdateBorrowRequestDto,
  ) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });

    if (!request) {
      throw new NotFoundException('Borrow request not found.');
    }

    const returnedAt =
      dto.status === BorrowStatus.RETURNED ? new Date() : undefined;

    const fineAmount =
      returnedAt
        ? calculateFine(request.dueDate, returnedAt, this.ratePerDay)
        : undefined;

    return this.prisma.borrowRequest.update({
      where: { id },
      data: {
        status: dto.status,
        ...(returnedAt && { returnedAt, fineAmount }),
      },
      include: { user: true, book: true },
    });
  }
}
