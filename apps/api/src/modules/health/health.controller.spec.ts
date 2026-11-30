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
