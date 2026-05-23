import { userService } from '../user.service';
import { userRepository } from '../user.repository';
import { NotFoundError, ConflictError } from '@/utils/errors';

jest.mock('../user.repository');
const mockedRepo = userRepository as jest.Mocked<typeof userRepository>;

const mockUser = {
  id: 'clx1234567890',
  name: 'Test User',
  email: 'test@example.com',
  createdAt: new Date(),
  updatedAt: new Date(),
};

describe('UserService', () => {
  beforeEach(() => jest.clearAllMocks());

  describe('getById', () => {
    it('should return user when found', async () => {
      mockedRepo.findById.mockResolvedValue(mockUser);
      const result = await userService.getById(mockUser.id);
      expect(result).toEqual(mockUser);
      expect(mockedRepo.findById).toHaveBeenCalledWith(mockUser.id);
    });

    it('should throw NotFoundError when user does not exist', async () => {
      mockedRepo.findById.mockResolvedValue(null);
      await expect(userService.getById('nonexistent')).rejects.toThrow(NotFoundError);
    });
  });

  describe('create', () => {
    it('should create user when email is unique', async () => {
      mockedRepo.findByEmail.mockResolvedValue(null);
      mockedRepo.create.mockResolvedValue(mockUser);
      const result = await userService.create({ name: 'Test User', email: 'test@example.com' });
      expect(result).toEqual(mockUser);
    });

    it('should throw ConflictError when email already exists', async () => {
      mockedRepo.findByEmail.mockResolvedValue(mockUser);
      await expect(
        userService.create({ name: 'Test User', email: 'test@example.com' }),
      ).rejects.toThrow(ConflictError);
    });
  });

  describe('delete', () => {
    it('should delete user when found', async () => {
      mockedRepo.findById.mockResolvedValue(mockUser);
      mockedRepo.delete.mockResolvedValue(mockUser);
      await userService.delete(mockUser.id);
      expect(mockedRepo.delete).toHaveBeenCalledWith(mockUser.id);
    });

    it('should throw NotFoundError when user not found', async () => {
      mockedRepo.findById.mockResolvedValue(null);
      await expect(userService.delete('nonexistent')).rejects.toThrow(NotFoundError);
    });
  });
});
