export declare const Rol: {
    readonly ADMIN: "ADMIN";
    readonly CAJERO: "CAJERO";
    readonly CLIENTE: "CLIENTE";
};
export type Rol = (typeof Rol)[keyof typeof Rol];
export declare const Canal: {
    readonly MOSTRADOR: "MOSTRADOR";
    readonly WEB: "WEB";
};
export type Canal = (typeof Canal)[keyof typeof Canal];
export declare const EstadoVenta: {
    readonly PENDIENTE: "PENDIENTE";
    readonly PAGADO: "PAGADO";
    readonly EN_CAMINO: "EN_CAMINO";
    readonly ENTREGADO: "ENTREGADO";
    readonly CANCELADO: "CANCELADO";
};
export type EstadoVenta = (typeof EstadoVenta)[keyof typeof EstadoVenta];
export declare const MetodoPago: {
    readonly EFECTIVO: "EFECTIVO";
    readonly TARJETA: "TARJETA";
    readonly QR: "QR";
};
export type MetodoPago = (typeof MetodoPago)[keyof typeof MetodoPago];
export declare const EstadoCaja: {
    readonly ABIERTA: "ABIERTA";
    readonly CERRADA: "CERRADA";
};
export type EstadoCaja = (typeof EstadoCaja)[keyof typeof EstadoCaja];
