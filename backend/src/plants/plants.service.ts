import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePlantDto } from './dto/create-plant.dto';
import { UpdatePlantDto } from './dto/update-plant.dto';

type PlantSummary = {
  status: string;
  category: string;
};

@Injectable()
export class PlantsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(userId: number) {
    return this.prisma.plant.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getStats(userId: number) {
    const plants: PlantSummary[] =
      await this.prisma.plant.findMany({
        where: { userId },
        select: {
          status: true,
          category: true,
        },
      });

    const total = plants.length;

    const healthy = plants.filter(
      (plant) => plant.status === 'SEHAT',
    ).length;

    const needsWater = plants.filter(
      (plant) => plant.status === 'PERLU_DISIRAM',
    ).length;

    const needsCare = plants.filter(
      (plant) => plant.status === 'PERLU_PERAWATAN',
    ).length;

    const categoryMap = new Map<string, number>();

    for (const plant of plants) {
      categoryMap.set(
        plant.category,
        (categoryMap.get(plant.category) ?? 0) + 1,
      );
    }

    const categories = Array.from(categoryMap.entries()).map(
      ([name, count]) => ({
        name,
        total: count,
      }),
    );

    return {
      total,
      healthy,
      needsWater,
      needsCare,
      categories,
    };
  }

  async create(userId: number, dto: CreatePlantDto) {
    return this.prisma.plant.create({
      data: {
        name: dto.name,
        scientific: dto.scientific,
        category: dto.category,
        location: dto.location,
        wateringDays: dto.wateringDays,
        lastWatered: dto.lastWatered
          ? new Date(dto.lastWatered)
          : null,
        status: dto.status ?? 'SEHAT',
        notes: dto.notes,
        userId,
      },
    });
  }

  async update(
    userId: number,
    id: number,
    dto: UpdatePlantDto,
  ) {
    await this.ensureOwnership(userId, id);

    return this.prisma.plant.update({
      where: { id },
      data: {
        ...dto,
        lastWatered:
          dto.lastWatered === undefined
            ? undefined
            : dto.lastWatered
              ? new Date(dto.lastWatered)
              : null,
      },
    });
  }

  async remove(userId: number, id: number) {
    await this.ensureOwnership(userId, id);

    await this.prisma.plant.delete({
      where: { id },
    });

    return {
      message: 'Tanaman berhasil dihapus',
    };
  }

  private async ensureOwnership(userId: number, id: number) {
    const plant = await this.prisma.plant.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!plant) {
      throw new NotFoundException('Tanaman tidak ditemukan');
    }

    return plant;
  }
}