import {
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsString,
  Matches,
  MinLength,
} from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  name: string;
 
  @IsNotEmpty()
  @IsEmail()
  @Matches(/^[^\s@]+@aiub\.edu$/i, {
    message: 'email must use the aiub.edu domain',
  })
  email: string;

  @IsString()
  @MinLength(6)
  @Matches(/[A-Z]/, {
    message: 'password must contain at least one uppercase character',
  })
  password: string;

  @IsString()
  @IsNotEmpty()
  @IsIn(['male', 'female'], {
    message: 'gender must be either male or female',
  })
  gender: 'male' | 'female';

  @IsString()
  @Matches(/^\d+$/, {
    message: 'phone must contain only numbers',
  })
  phone: string;

  @IsString()
  @IsNotEmpty()
  role: string;
}
