import { Test, TestingModule } from '@nestjs/testing';
import { CommandCenterController } from './command-center.controller';

describe('CommandCenterController', () => {
  let controller: CommandCenterController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CommandCenterController],
    }).compile();

    controller = module.get<CommandCenterController>(CommandCenterController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
