import { Column, DataType, Model, Table } from 'sequelize-typescript';
import { UserRole } from '../../shared/enums';

@Table({ tableName: 'users', timestamps: true })
export class Auth extends Model {
  @Column({ type: DataType.STRING(80), allowNull: false })
  name: string;

  @Column({ type: DataType.STRING(120), allowNull: false, unique: true })
  email: string;

  // bcrypt hash; hech qachon javobga qo'shilmaydi
  @Column({ type: DataType.STRING, allowNull: false })
  password: string;

  @Column({
    type: DataType.ENUM(...Object.values(UserRole)),
    allowNull: false,
    defaultValue: UserRole.USER,
  })
  role: UserRole;

  // Profil rasmi (avatar): masalan /uploads/avatars/<uuid>.jpg
  @Column({ type: DataType.STRING, allowNull: true })
  image: string | null;
}
