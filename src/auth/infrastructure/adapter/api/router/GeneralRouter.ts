import AbstractGeneralRouter from "../../../../domain/api/AbstractGeneralRouter";
import AuthController from "../controller/AuthController";
import authMiddleware from "../middleware/AuthMiddleware"; // función
import RoleMiddleware from "../middleware/RoleMiddleware";
import JwtProvider from "../../../../../shared/infrastructure/security/JwtConfig";

export default class GeneralRouter extends AbstractGeneralRouter {
  private readonly roleMiddleware: RoleMiddleware;

  constructor(
    private readonly authController: AuthController,
  ) {
    super("/api/v1.0");

    const jwtProvider = new JwtProvider();
    this.roleMiddleware = new RoleMiddleware(jwtProvider);

    this.routes();
  }

  protected override routes(): void {
    this.router.post("/auth/login", (req, res) =>
      this.authController.login(req, res)
    );
  }
}
