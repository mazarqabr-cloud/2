<<<<<<< LOCAL (Your changes)
import { Module } from "@nestjs/common";
import { HealthController } from "./health.controller";

@Module({
  controllers: [HealthController],
})
export class HealthModule {}

=======
import { Module, Controller, Get } from "@nestjs/common";

@Controller("health")
export class HealthController {
  @Get()
  check() {
    return { status: "ok", service: "chat-api", version: "0.1.0" };
  }
}

@Module({
  controllers: [HealthController],
})
export class HealthModule {}

>>>>>>> REMOTE (Changes from GitHub)
