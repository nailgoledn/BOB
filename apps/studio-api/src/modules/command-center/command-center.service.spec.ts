import { Test, TestingModule } from '@nestjs/testing';
import { CommandCenterService } from './command-center.service';

describe('CommandCenterService', () => {
  let service: CommandCenterService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CommandCenterService],
    }).compile();

    service = module.get<CommandCenterService>(CommandCenterService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
