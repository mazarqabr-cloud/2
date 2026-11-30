<<<<<<< LOCAL (Your changes)
import { Test, TestingModule } from "@nestjs/testing";
import { HealthController } from "./health.controller";

describe("HealthController", () => {
  let controller: HealthController;

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      controllers: [HealthController],
    }).compile();

    controller = moduleRef.get<HealthController>(HealthController);
  });

  it("should report ok status", () => {
    const res = controller.check();
    expect(res.status).toBe("ok");
    expect(res.service).toBe("chat-api");
  });
});

=======
import { Test } from "@nestjs/testing";
import { HealthController } from "./health.module";

describe("HealthController", () => {
  let controller: HealthController;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [HealthController],
    }).compile();

    controller = moduleRef.get(HealthController);
  });

  it("should report ok status", () => {
    const res = controller.check();
    expect(res.status).toBe("ok");
    expect(res.service).toBe("chat-api");
  });
});

>>>>>>> REMOTE (Changes from GitHub)
