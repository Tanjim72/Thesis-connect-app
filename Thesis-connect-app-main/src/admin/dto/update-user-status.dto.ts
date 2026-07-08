export class UpdateUserStatusDto {
  status: 'verified' | 'blocked' | 'pending';
  reason?: string;
}
