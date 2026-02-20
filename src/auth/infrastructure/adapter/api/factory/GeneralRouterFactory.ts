import AbstractGeneralRouter from "../../../../domain/api/AbstractGeneralRouter";
import AuthController from "../controller/AuthController";
import AuthRouter from "../router/GeneralRouter";
import JsonUserRepository from "../../../repository/JsonUserRepository";
import JsonUserDBC from "../../../../../shared/infrastructure/dbc/users/UserDBC";
import JsonReportDBC from "../../../../../shared/infrastructure/dbc/reports/ReportDBC";
import JwtConfig from "../../../../../shared/infrastructure/security/JwtConfig";
import LoginUseCase from "../../../../application/usecase/LoginUseCase";
import AuthService from "../../../../application/service/AuthService";
import JwtRepository from "../../../repository/JWTRepository";

export default class GeneralRouterFactory {
  static readonly create = (): AbstractGeneralRouter => {
    // Usuario
    const userDBC = JsonUserDBC.getInstance();
    const userRepository = new JsonUserRepository(userDBC);

    // JWT
    const jwtConfig = JwtConfig.getInstance();
    const jwtRepository = new JwtRepository(jwtConfig);

    // Auth Service y Controller
    const userService = new AuthService(userRepository, jwtRepository);
    const loginUseCase = new LoginUseCase(userService, jwtRepository);
    const authController = new AuthController(loginUseCase);

    // Router
    const authRouter = new AuthRouter(
      authController,
    );

    return authRouter;
  };
}
