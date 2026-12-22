import { BadGatewayException, BadRequestException, Body, Controller, Post, UseGuards } from '@nestjs/common';
import { IsString, MaxLength, MinLength } from 'class-validator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

class AiDraftDto { @IsString() @MinLength(5) @MaxLength(1000) description: string; }
@Controller('ai')
@UseGuards(JwtAuthGuard)
export class AiController {
  @Post('laundry-draft')
  async createDraft(@Body() body: AiDraftDto) {
    if (!process.env.GEMINI_API_KEY) throw new BadGatewayException('Layanan AI belum dikonfigurasi');
    // TODO Pekan 13: panggil provider AI dari backend, parse JSON, lalu normalisasi setiap field.
    // Output hanya draft untuk ditinjau pengguna; jangan simpan otomatis ke database.
    if (!body.description.trim()) throw new BadRequestException('Deskripsi tidak boleh kosong');
    return { draft: { serviceSuggestion: 'Cuci reguler', note: body.description.trim().slice(0, 250) }, requiresConfirmation: true };
  }
}
