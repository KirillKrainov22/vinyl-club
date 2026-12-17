"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiErrorFilter = void 0;
const common_1 = require("@nestjs/common");
function describe(error) {
    if (error instanceof common_1.HttpException && error.getStatus() < 500) {
        const body = error.getResponse();
        const detail = typeof body === 'string' ? body : 'message' in body ? body.message : error.message;
        return [error.getStatus(), Array.isArray(detail) ? detail.join('. ') : String(detail)];
    }
    if (error instanceof Error && 'code' in error) {
        switch (error.code) {
            case 'P2002': return [409, 'Лейбл с таким названием уже существует'];
            case 'P2003': return [400, 'Исполнитель или лейбл не найден'];
            case 'P2025': return [404, 'Запись не найдена'];
        }
    }
    return [500, 'Внутренняя ошибка сервера'];
}
let ApiErrorFilter = class ApiErrorFilter {
    catch(error, host) {
        const [statusCode, message] = describe(error);
        host.switchToHttp().getResponse().status(statusCode).json({ statusCode, message });
    }
};
exports.ApiErrorFilter = ApiErrorFilter;
exports.ApiErrorFilter = ApiErrorFilter = __decorate([
    (0, common_1.Catch)()
], ApiErrorFilter);
