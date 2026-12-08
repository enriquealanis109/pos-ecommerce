"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EstadoCaja = exports.MetodoPago = exports.EstadoVenta = exports.Canal = exports.Rol = void 0;
exports.Rol = {
    ADMIN: 'ADMIN',
    CAJERO: 'CAJERO',
    CLIENTE: 'CLIENTE'
};
exports.Canal = {
    MOSTRADOR: 'MOSTRADOR',
    WEB: 'WEB'
};
exports.EstadoVenta = {
    PENDIENTE: 'PENDIENTE',
    PAGADO: 'PAGADO',
    EN_CAMINO: 'EN_CAMINO',
    ENTREGADO: 'ENTREGADO',
    CANCELADO: 'CANCELADO'
};
exports.MetodoPago = {
    EFECTIVO: 'EFECTIVO',
    TARJETA: 'TARJETA',
    QR: 'QR'
};
exports.EstadoCaja = {
    ABIERTA: 'ABIERTA',
    CERRADA: 'CERRADA'
};
//# sourceMappingURL=enums.js.map