export class CreateAnnouncementDto {
  title: string;
  message: string;
  audience?: string; // e.g. all, students, teachers
}
