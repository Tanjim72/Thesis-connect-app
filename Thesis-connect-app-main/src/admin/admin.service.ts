import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserStatusDto } from './dto/update-user-status.dto';
import { CreateAnnouncementDto } from './dto/create-announcement.dto';
import { UpdateAnnouncementDto } from './dto/update-announcement.dto';

@Injectable()
export class AdminService {
  private users = [] as any[];
  private announcements = [] as any[];

  createUser(dto: CreateUserDto) {
    const user = { id: Date.now().toString(), ...dto, status: 'pending' };
    this.users.push(user);
    return user;
  }

  findUsers(filter?: { role?: string; status?: string }) {
    return this.users.filter((u) => {
      if (filter?.role && u.role !== filter.role) return false;
      if (filter?.status && u.status !== filter.status) return false;
      return true;
    });
  }

  findUserById(id: string) {
    return this.users.find((u) => u.id === id);
  }

  updateUserStatus(id: string, dto: UpdateUserStatusDto) {
    const user = this.findUserById(id);
    if (!user) throw new NotFoundException('User not found');
    user.status = dto.status;
    if (dto.reason) user.reason = dto.reason;
    return user;
  }

  removeUser(id: string) {
    const idx = this.users.findIndex((u) => u.id === id);
    if (idx === -1) throw new NotFoundException('User not found');
    const [removed] = this.users.splice(idx, 1);
    return removed;
  }

  createAnnouncement(dto: CreateAnnouncementDto) {
    const ann = { id: Date.now().toString(), ...dto, createdAt: new Date() };
    this.announcements.push(ann);
    return ann;
  }

  updateAnnouncement(id: string, dto: UpdateAnnouncementDto) {
    const ann = this.announcements.find((a) => a.id === id);
    if (!ann) throw new NotFoundException('Announcement not found');
    Object.assign(ann, dto);
    return ann;
  }

  getReports(filter?: { semester?: string }) {
    // simple example report: group count
    const groups = new Set(this.users.map((u) => u.role));
    return { totalUsers: this.users.length, groupCount: groups.size, semester: filter?.semester || null };
  }
}
