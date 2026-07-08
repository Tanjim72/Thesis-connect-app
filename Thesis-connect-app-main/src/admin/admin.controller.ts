import { Controller, Get, Post, Put, Patch, Delete, Body, Param, Query } from '@nestjs/common';
import { AdminService } from './admin.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserStatusDto } from './dto/update-user-status.dto';
import { CreateAnnouncementDto } from './dto/create-announcement.dto';
import { UpdateAnnouncementDto } from './dto/update-announcement.dto';

@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

 
  @Post('users')
  createUser(@Body() dto: CreateUserDto) {
    return this.adminService.createUser(dto);
  }

  // 2. GET /admin/users?role=student&status=verified
  @Get('users')
  findUsers(@Query('role') role: string, @Query('status') status: string) {
    return this.adminService.findUsers({ role, status });
  }

  // 3. GET /admin/users/:id
  @Get('users/:id')
  getUser(@Param('id') id: string) {
    return this.adminService.findUserById(id);
  }

  // 4. PATCH /admin/users/:id/status
  @Patch('users/:id/status')
  updateUserStatus(@Param('id') id: string, @Body() dto: UpdateUserStatusDto) {
    return this.adminService.updateUserStatus(id, dto);
  }

  // 5. DELETE /admin/users/:id
  @Delete('users/:id')
  removeUser(@Param('id') id: string) {
    return this.adminService.removeUser(id);
  }

  // 6. POST /admin/announcements
  @Post('announcements')
  createAnnouncement(@Body() dto: CreateAnnouncementDto) {
    return this.adminService.createAnnouncement(dto);
  }

  // 7. PUT /admin/announcements/:id
  @Put('announcements/:id')
  updateAnnouncement(@Param('id') id: string, @Body() dto: UpdateAnnouncementDto) {
    return this.adminService.updateAnnouncement(id, dto);
  }

  // 8. GET /admin/reports?semester=2026
  @Get('reports')
  getReports(@Query('semester') semester: string) {
    return this.adminService.getReports({ semester });
  }
}
