import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type PagoModel = runtime.Types.Result.DefaultSelection<Prisma.$PagoPayload>;
export type AggregatePago = {
    _count: PagoCountAggregateOutputType | null;
    _avg: PagoAvgAggregateOutputType | null;
    _sum: PagoSumAggregateOutputType | null;
    _min: PagoMinAggregateOutputType | null;
    _max: PagoMaxAggregateOutputType | null;
};
export type PagoAvgAggregateOutputType = {
    id: number | null;
    monto: runtime.Decimal | null;
    ventaId: number | null;
};
export type PagoSumAggregateOutputType = {
    id: number | null;
    monto: runtime.Decimal | null;
    ventaId: number | null;
};
export type PagoMinAggregateOutputType = {
    id: number | null;
    monto: runtime.Decimal | null;
    metodo: $Enums.MetodoPago | null;
    fecha: Date | null;
    ventaId: number | null;
};
export type PagoMaxAggregateOutputType = {
    id: number | null;
    monto: runtime.Decimal | null;
    metodo: $Enums.MetodoPago | null;
    fecha: Date | null;
    ventaId: number | null;
};
export type PagoCountAggregateOutputType = {
    id: number;
    monto: number;
    metodo: number;
    fecha: number;
    ventaId: number;
    _all: number;
};
export type PagoAvgAggregateInputType = {
    id?: true;
    monto?: true;
    ventaId?: true;
};
export type PagoSumAggregateInputType = {
    id?: true;
    monto?: true;
    ventaId?: true;
};
export type PagoMinAggregateInputType = {
    id?: true;
    monto?: true;
    metodo?: true;
    fecha?: true;
    ventaId?: true;
};
export type PagoMaxAggregateInputType = {
    id?: true;
    monto?: true;
    metodo?: true;
    fecha?: true;
    ventaId?: true;
};
export type PagoCountAggregateInputType = {
    id?: true;
    monto?: true;
    metodo?: true;
    fecha?: true;
    ventaId?: true;
    _all?: true;
};
export type PagoAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PagoWhereInput;
    orderBy?: Prisma.PagoOrderByWithRelationInput | Prisma.PagoOrderByWithRelationInput[];
    cursor?: Prisma.PagoWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | PagoCountAggregateInputType;
    _avg?: PagoAvgAggregateInputType;
    _sum?: PagoSumAggregateInputType;
    _min?: PagoMinAggregateInputType;
    _max?: PagoMaxAggregateInputType;
};
export type GetPagoAggregateType<T extends PagoAggregateArgs> = {
    [P in keyof T & keyof AggregatePago]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePago[P]> : Prisma.GetScalarType<T[P], AggregatePago[P]>;
};
export type PagoGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PagoWhereInput;
    orderBy?: Prisma.PagoOrderByWithAggregationInput | Prisma.PagoOrderByWithAggregationInput[];
    by: Prisma.PagoScalarFieldEnum[] | Prisma.PagoScalarFieldEnum;
    having?: Prisma.PagoScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PagoCountAggregateInputType | true;
    _avg?: PagoAvgAggregateInputType;
    _sum?: PagoSumAggregateInputType;
    _min?: PagoMinAggregateInputType;
    _max?: PagoMaxAggregateInputType;
};
export type PagoGroupByOutputType = {
    id: number;
    monto: runtime.Decimal;
    metodo: $Enums.MetodoPago;
    fecha: Date;
    ventaId: number;
    _count: PagoCountAggregateOutputType | null;
    _avg: PagoAvgAggregateOutputType | null;
    _sum: PagoSumAggregateOutputType | null;
    _min: PagoMinAggregateOutputType | null;
    _max: PagoMaxAggregateOutputType | null;
};
export type GetPagoGroupByPayload<T extends PagoGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PagoGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PagoGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PagoGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PagoGroupByOutputType[P]>;
}>>;
export type PagoWhereInput = {
    AND?: Prisma.PagoWhereInput | Prisma.PagoWhereInput[];
    OR?: Prisma.PagoWhereInput[];
    NOT?: Prisma.PagoWhereInput | Prisma.PagoWhereInput[];
    id?: Prisma.IntFilter<"Pago"> | number;
    monto?: Prisma.DecimalFilter<"Pago"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    metodo?: Prisma.EnumMetodoPagoFilter<"Pago"> | $Enums.MetodoPago;
    fecha?: Prisma.DateTimeFilter<"Pago"> | Date | string;
    ventaId?: Prisma.IntFilter<"Pago"> | number;
    venta?: Prisma.XOR<Prisma.VentaScalarRelationFilter, Prisma.VentaWhereInput>;
};
export type PagoOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    monto?: Prisma.SortOrder;
    metodo?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    ventaId?: Prisma.SortOrder;
    venta?: Prisma.VentaOrderByWithRelationInput;
};
export type PagoWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.PagoWhereInput | Prisma.PagoWhereInput[];
    OR?: Prisma.PagoWhereInput[];
    NOT?: Prisma.PagoWhereInput | Prisma.PagoWhereInput[];
    monto?: Prisma.DecimalFilter<"Pago"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    metodo?: Prisma.EnumMetodoPagoFilter<"Pago"> | $Enums.MetodoPago;
    fecha?: Prisma.DateTimeFilter<"Pago"> | Date | string;
    ventaId?: Prisma.IntFilter<"Pago"> | number;
    venta?: Prisma.XOR<Prisma.VentaScalarRelationFilter, Prisma.VentaWhereInput>;
}, "id">;
export type PagoOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    monto?: Prisma.SortOrder;
    metodo?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    ventaId?: Prisma.SortOrder;
    _count?: Prisma.PagoCountOrderByAggregateInput;
    _avg?: Prisma.PagoAvgOrderByAggregateInput;
    _max?: Prisma.PagoMaxOrderByAggregateInput;
    _min?: Prisma.PagoMinOrderByAggregateInput;
    _sum?: Prisma.PagoSumOrderByAggregateInput;
};
export type PagoScalarWhereWithAggregatesInput = {
    AND?: Prisma.PagoScalarWhereWithAggregatesInput | Prisma.PagoScalarWhereWithAggregatesInput[];
    OR?: Prisma.PagoScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PagoScalarWhereWithAggregatesInput | Prisma.PagoScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Pago"> | number;
    monto?: Prisma.DecimalWithAggregatesFilter<"Pago"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    metodo?: Prisma.EnumMetodoPagoWithAggregatesFilter<"Pago"> | $Enums.MetodoPago;
    fecha?: Prisma.DateTimeWithAggregatesFilter<"Pago"> | Date | string;
    ventaId?: Prisma.IntWithAggregatesFilter<"Pago"> | number;
};
export type PagoCreateInput = {
    monto: runtime.Decimal | runtime.DecimalJsLike | number | string;
    metodo: $Enums.MetodoPago;
    fecha?: Date | string;
    venta: Prisma.VentaCreateNestedOneWithoutPagosInput;
};
export type PagoUncheckedCreateInput = {
    id?: number;
    monto: runtime.Decimal | runtime.DecimalJsLike | number | string;
    metodo: $Enums.MetodoPago;
    fecha?: Date | string;
    ventaId: number;
};
export type PagoUpdateInput = {
    monto?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    metodo?: Prisma.EnumMetodoPagoFieldUpdateOperationsInput | $Enums.MetodoPago;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    venta?: Prisma.VentaUpdateOneRequiredWithoutPagosNestedInput;
};
export type PagoUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    monto?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    metodo?: Prisma.EnumMetodoPagoFieldUpdateOperationsInput | $Enums.MetodoPago;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ventaId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type PagoCreateManyInput = {
    id?: number;
    monto: runtime.Decimal | runtime.DecimalJsLike | number | string;
    metodo: $Enums.MetodoPago;
    fecha?: Date | string;
    ventaId: number;
};
export type PagoUpdateManyMutationInput = {
    monto?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    metodo?: Prisma.EnumMetodoPagoFieldUpdateOperationsInput | $Enums.MetodoPago;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PagoUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    monto?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    metodo?: Prisma.EnumMetodoPagoFieldUpdateOperationsInput | $Enums.MetodoPago;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ventaId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type PagoListRelationFilter = {
    every?: Prisma.PagoWhereInput;
    some?: Prisma.PagoWhereInput;
    none?: Prisma.PagoWhereInput;
};
export type PagoOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type PagoCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    monto?: Prisma.SortOrder;
    metodo?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    ventaId?: Prisma.SortOrder;
};
export type PagoAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    monto?: Prisma.SortOrder;
    ventaId?: Prisma.SortOrder;
};
export type PagoMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    monto?: Prisma.SortOrder;
    metodo?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    ventaId?: Prisma.SortOrder;
};
export type PagoMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    monto?: Prisma.SortOrder;
    metodo?: Prisma.SortOrder;
    fecha?: Prisma.SortOrder;
    ventaId?: Prisma.SortOrder;
};
export type PagoSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    monto?: Prisma.SortOrder;
    ventaId?: Prisma.SortOrder;
};
export type PagoCreateNestedManyWithoutVentaInput = {
    create?: Prisma.XOR<Prisma.PagoCreateWithoutVentaInput, Prisma.PagoUncheckedCreateWithoutVentaInput> | Prisma.PagoCreateWithoutVentaInput[] | Prisma.PagoUncheckedCreateWithoutVentaInput[];
    connectOrCreate?: Prisma.PagoCreateOrConnectWithoutVentaInput | Prisma.PagoCreateOrConnectWithoutVentaInput[];
    createMany?: Prisma.PagoCreateManyVentaInputEnvelope;
    connect?: Prisma.PagoWhereUniqueInput | Prisma.PagoWhereUniqueInput[];
};
export type PagoUncheckedCreateNestedManyWithoutVentaInput = {
    create?: Prisma.XOR<Prisma.PagoCreateWithoutVentaInput, Prisma.PagoUncheckedCreateWithoutVentaInput> | Prisma.PagoCreateWithoutVentaInput[] | Prisma.PagoUncheckedCreateWithoutVentaInput[];
    connectOrCreate?: Prisma.PagoCreateOrConnectWithoutVentaInput | Prisma.PagoCreateOrConnectWithoutVentaInput[];
    createMany?: Prisma.PagoCreateManyVentaInputEnvelope;
    connect?: Prisma.PagoWhereUniqueInput | Prisma.PagoWhereUniqueInput[];
};
export type PagoUpdateManyWithoutVentaNestedInput = {
    create?: Prisma.XOR<Prisma.PagoCreateWithoutVentaInput, Prisma.PagoUncheckedCreateWithoutVentaInput> | Prisma.PagoCreateWithoutVentaInput[] | Prisma.PagoUncheckedCreateWithoutVentaInput[];
    connectOrCreate?: Prisma.PagoCreateOrConnectWithoutVentaInput | Prisma.PagoCreateOrConnectWithoutVentaInput[];
    upsert?: Prisma.PagoUpsertWithWhereUniqueWithoutVentaInput | Prisma.PagoUpsertWithWhereUniqueWithoutVentaInput[];
    createMany?: Prisma.PagoCreateManyVentaInputEnvelope;
    set?: Prisma.PagoWhereUniqueInput | Prisma.PagoWhereUniqueInput[];
    disconnect?: Prisma.PagoWhereUniqueInput | Prisma.PagoWhereUniqueInput[];
    delete?: Prisma.PagoWhereUniqueInput | Prisma.PagoWhereUniqueInput[];
    connect?: Prisma.PagoWhereUniqueInput | Prisma.PagoWhereUniqueInput[];
    update?: Prisma.PagoUpdateWithWhereUniqueWithoutVentaInput | Prisma.PagoUpdateWithWhereUniqueWithoutVentaInput[];
    updateMany?: Prisma.PagoUpdateManyWithWhereWithoutVentaInput | Prisma.PagoUpdateManyWithWhereWithoutVentaInput[];
    deleteMany?: Prisma.PagoScalarWhereInput | Prisma.PagoScalarWhereInput[];
};
export type PagoUncheckedUpdateManyWithoutVentaNestedInput = {
    create?: Prisma.XOR<Prisma.PagoCreateWithoutVentaInput, Prisma.PagoUncheckedCreateWithoutVentaInput> | Prisma.PagoCreateWithoutVentaInput[] | Prisma.PagoUncheckedCreateWithoutVentaInput[];
    connectOrCreate?: Prisma.PagoCreateOrConnectWithoutVentaInput | Prisma.PagoCreateOrConnectWithoutVentaInput[];
    upsert?: Prisma.PagoUpsertWithWhereUniqueWithoutVentaInput | Prisma.PagoUpsertWithWhereUniqueWithoutVentaInput[];
    createMany?: Prisma.PagoCreateManyVentaInputEnvelope;
    set?: Prisma.PagoWhereUniqueInput | Prisma.PagoWhereUniqueInput[];
    disconnect?: Prisma.PagoWhereUniqueInput | Prisma.PagoWhereUniqueInput[];
    delete?: Prisma.PagoWhereUniqueInput | Prisma.PagoWhereUniqueInput[];
    connect?: Prisma.PagoWhereUniqueInput | Prisma.PagoWhereUniqueInput[];
    update?: Prisma.PagoUpdateWithWhereUniqueWithoutVentaInput | Prisma.PagoUpdateWithWhereUniqueWithoutVentaInput[];
    updateMany?: Prisma.PagoUpdateManyWithWhereWithoutVentaInput | Prisma.PagoUpdateManyWithWhereWithoutVentaInput[];
    deleteMany?: Prisma.PagoScalarWhereInput | Prisma.PagoScalarWhereInput[];
};
export type EnumMetodoPagoFieldUpdateOperationsInput = {
    set?: $Enums.MetodoPago;
};
export type PagoCreateWithoutVentaInput = {
    monto: runtime.Decimal | runtime.DecimalJsLike | number | string;
    metodo: $Enums.MetodoPago;
    fecha?: Date | string;
};
export type PagoUncheckedCreateWithoutVentaInput = {
    id?: number;
    monto: runtime.Decimal | runtime.DecimalJsLike | number | string;
    metodo: $Enums.MetodoPago;
    fecha?: Date | string;
};
export type PagoCreateOrConnectWithoutVentaInput = {
    where: Prisma.PagoWhereUniqueInput;
    create: Prisma.XOR<Prisma.PagoCreateWithoutVentaInput, Prisma.PagoUncheckedCreateWithoutVentaInput>;
};
export type PagoCreateManyVentaInputEnvelope = {
    data: Prisma.PagoCreateManyVentaInput | Prisma.PagoCreateManyVentaInput[];
    skipDuplicates?: boolean;
};
export type PagoUpsertWithWhereUniqueWithoutVentaInput = {
    where: Prisma.PagoWhereUniqueInput;
    update: Prisma.XOR<Prisma.PagoUpdateWithoutVentaInput, Prisma.PagoUncheckedUpdateWithoutVentaInput>;
    create: Prisma.XOR<Prisma.PagoCreateWithoutVentaInput, Prisma.PagoUncheckedCreateWithoutVentaInput>;
};
export type PagoUpdateWithWhereUniqueWithoutVentaInput = {
    where: Prisma.PagoWhereUniqueInput;
    data: Prisma.XOR<Prisma.PagoUpdateWithoutVentaInput, Prisma.PagoUncheckedUpdateWithoutVentaInput>;
};
export type PagoUpdateManyWithWhereWithoutVentaInput = {
    where: Prisma.PagoScalarWhereInput;
    data: Prisma.XOR<Prisma.PagoUpdateManyMutationInput, Prisma.PagoUncheckedUpdateManyWithoutVentaInput>;
};
export type PagoScalarWhereInput = {
    AND?: Prisma.PagoScalarWhereInput | Prisma.PagoScalarWhereInput[];
    OR?: Prisma.PagoScalarWhereInput[];
    NOT?: Prisma.PagoScalarWhereInput | Prisma.PagoScalarWhereInput[];
    id?: Prisma.IntFilter<"Pago"> | number;
    monto?: Prisma.DecimalFilter<"Pago"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    metodo?: Prisma.EnumMetodoPagoFilter<"Pago"> | $Enums.MetodoPago;
    fecha?: Prisma.DateTimeFilter<"Pago"> | Date | string;
    ventaId?: Prisma.IntFilter<"Pago"> | number;
};
export type PagoCreateManyVentaInput = {
    id?: number;
    monto: runtime.Decimal | runtime.DecimalJsLike | number | string;
    metodo: $Enums.MetodoPago;
    fecha?: Date | string;
};
export type PagoUpdateWithoutVentaInput = {
    monto?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    metodo?: Prisma.EnumMetodoPagoFieldUpdateOperationsInput | $Enums.MetodoPago;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PagoUncheckedUpdateWithoutVentaInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    monto?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    metodo?: Prisma.EnumMetodoPagoFieldUpdateOperationsInput | $Enums.MetodoPago;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PagoUncheckedUpdateManyWithoutVentaInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    monto?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    metodo?: Prisma.EnumMetodoPagoFieldUpdateOperationsInput | $Enums.MetodoPago;
    fecha?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PagoSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    monto?: boolean;
    metodo?: boolean;
    fecha?: boolean;
    ventaId?: boolean;
    venta?: boolean | Prisma.VentaDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["pago"]>;
export type PagoSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    monto?: boolean;
    metodo?: boolean;
    fecha?: boolean;
    ventaId?: boolean;
    venta?: boolean | Prisma.VentaDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["pago"]>;
export type PagoSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    monto?: boolean;
    metodo?: boolean;
    fecha?: boolean;
    ventaId?: boolean;
    venta?: boolean | Prisma.VentaDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["pago"]>;
export type PagoSelectScalar = {
    id?: boolean;
    monto?: boolean;
    metodo?: boolean;
    fecha?: boolean;
    ventaId?: boolean;
};
export type PagoOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "monto" | "metodo" | "fecha" | "ventaId", ExtArgs["result"]["pago"]>;
export type PagoInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    venta?: boolean | Prisma.VentaDefaultArgs<ExtArgs>;
};
export type PagoIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    venta?: boolean | Prisma.VentaDefaultArgs<ExtArgs>;
};
export type PagoIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    venta?: boolean | Prisma.VentaDefaultArgs<ExtArgs>;
};
export type $PagoPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Pago";
    objects: {
        venta: Prisma.$VentaPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        monto: runtime.Decimal;
        metodo: $Enums.MetodoPago;
        fecha: Date;
        ventaId: number;
    }, ExtArgs["result"]["pago"]>;
    composites: {};
};
export type PagoGetPayload<S extends boolean | null | undefined | PagoDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PagoPayload, S>;
export type PagoCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PagoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PagoCountAggregateInputType | true;
};
export interface PagoDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Pago'];
        meta: {
            name: 'Pago';
        };
    };
    findUnique<T extends PagoFindUniqueArgs>(args: Prisma.SelectSubset<T, PagoFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PagoClient<runtime.Types.Result.GetResult<Prisma.$PagoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends PagoFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PagoFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PagoClient<runtime.Types.Result.GetResult<Prisma.$PagoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends PagoFindFirstArgs>(args?: Prisma.SelectSubset<T, PagoFindFirstArgs<ExtArgs>>): Prisma.Prisma__PagoClient<runtime.Types.Result.GetResult<Prisma.$PagoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends PagoFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PagoFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PagoClient<runtime.Types.Result.GetResult<Prisma.$PagoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends PagoFindManyArgs>(args?: Prisma.SelectSubset<T, PagoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PagoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends PagoCreateArgs>(args: Prisma.SelectSubset<T, PagoCreateArgs<ExtArgs>>): Prisma.Prisma__PagoClient<runtime.Types.Result.GetResult<Prisma.$PagoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends PagoCreateManyArgs>(args?: Prisma.SelectSubset<T, PagoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends PagoCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, PagoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PagoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends PagoDeleteArgs>(args: Prisma.SelectSubset<T, PagoDeleteArgs<ExtArgs>>): Prisma.Prisma__PagoClient<runtime.Types.Result.GetResult<Prisma.$PagoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends PagoUpdateArgs>(args: Prisma.SelectSubset<T, PagoUpdateArgs<ExtArgs>>): Prisma.Prisma__PagoClient<runtime.Types.Result.GetResult<Prisma.$PagoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends PagoDeleteManyArgs>(args?: Prisma.SelectSubset<T, PagoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends PagoUpdateManyArgs>(args: Prisma.SelectSubset<T, PagoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends PagoUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, PagoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PagoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends PagoUpsertArgs>(args: Prisma.SelectSubset<T, PagoUpsertArgs<ExtArgs>>): Prisma.Prisma__PagoClient<runtime.Types.Result.GetResult<Prisma.$PagoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends PagoCountArgs>(args?: Prisma.Subset<T, PagoCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PagoCountAggregateOutputType> : number>;
    aggregate<T extends PagoAggregateArgs>(args: Prisma.Subset<T, PagoAggregateArgs>): Prisma.PrismaPromise<GetPagoAggregateType<T>>;
    groupBy<T extends PagoGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PagoGroupByArgs['orderBy'];
    } : {
        orderBy?: PagoGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PagoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPagoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: PagoFieldRefs;
}
export interface Prisma__PagoClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    venta<T extends Prisma.VentaDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.VentaDefaultArgs<ExtArgs>>): Prisma.Prisma__VentaClient<runtime.Types.Result.GetResult<Prisma.$VentaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface PagoFieldRefs {
    readonly id: Prisma.FieldRef<"Pago", 'Int'>;
    readonly monto: Prisma.FieldRef<"Pago", 'Decimal'>;
    readonly metodo: Prisma.FieldRef<"Pago", 'MetodoPago'>;
    readonly fecha: Prisma.FieldRef<"Pago", 'DateTime'>;
    readonly ventaId: Prisma.FieldRef<"Pago", 'Int'>;
}
export type PagoFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PagoSelect<ExtArgs> | null;
    omit?: Prisma.PagoOmit<ExtArgs> | null;
    include?: Prisma.PagoInclude<ExtArgs> | null;
    where: Prisma.PagoWhereUniqueInput;
};
export type PagoFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PagoSelect<ExtArgs> | null;
    omit?: Prisma.PagoOmit<ExtArgs> | null;
    include?: Prisma.PagoInclude<ExtArgs> | null;
    where: Prisma.PagoWhereUniqueInput;
};
export type PagoFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PagoSelect<ExtArgs> | null;
    omit?: Prisma.PagoOmit<ExtArgs> | null;
    include?: Prisma.PagoInclude<ExtArgs> | null;
    where?: Prisma.PagoWhereInput;
    orderBy?: Prisma.PagoOrderByWithRelationInput | Prisma.PagoOrderByWithRelationInput[];
    cursor?: Prisma.PagoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PagoScalarFieldEnum | Prisma.PagoScalarFieldEnum[];
};
export type PagoFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PagoSelect<ExtArgs> | null;
    omit?: Prisma.PagoOmit<ExtArgs> | null;
    include?: Prisma.PagoInclude<ExtArgs> | null;
    where?: Prisma.PagoWhereInput;
    orderBy?: Prisma.PagoOrderByWithRelationInput | Prisma.PagoOrderByWithRelationInput[];
    cursor?: Prisma.PagoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PagoScalarFieldEnum | Prisma.PagoScalarFieldEnum[];
};
export type PagoFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PagoSelect<ExtArgs> | null;
    omit?: Prisma.PagoOmit<ExtArgs> | null;
    include?: Prisma.PagoInclude<ExtArgs> | null;
    where?: Prisma.PagoWhereInput;
    orderBy?: Prisma.PagoOrderByWithRelationInput | Prisma.PagoOrderByWithRelationInput[];
    cursor?: Prisma.PagoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PagoScalarFieldEnum | Prisma.PagoScalarFieldEnum[];
};
export type PagoCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PagoSelect<ExtArgs> | null;
    omit?: Prisma.PagoOmit<ExtArgs> | null;
    include?: Prisma.PagoInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PagoCreateInput, Prisma.PagoUncheckedCreateInput>;
};
export type PagoCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.PagoCreateManyInput | Prisma.PagoCreateManyInput[];
    skipDuplicates?: boolean;
};
export type PagoCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PagoSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PagoOmit<ExtArgs> | null;
    data: Prisma.PagoCreateManyInput | Prisma.PagoCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.PagoIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type PagoUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PagoSelect<ExtArgs> | null;
    omit?: Prisma.PagoOmit<ExtArgs> | null;
    include?: Prisma.PagoInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PagoUpdateInput, Prisma.PagoUncheckedUpdateInput>;
    where: Prisma.PagoWhereUniqueInput;
};
export type PagoUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.PagoUpdateManyMutationInput, Prisma.PagoUncheckedUpdateManyInput>;
    where?: Prisma.PagoWhereInput;
    limit?: number;
};
export type PagoUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PagoSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PagoOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PagoUpdateManyMutationInput, Prisma.PagoUncheckedUpdateManyInput>;
    where?: Prisma.PagoWhereInput;
    limit?: number;
    include?: Prisma.PagoIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type PagoUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PagoSelect<ExtArgs> | null;
    omit?: Prisma.PagoOmit<ExtArgs> | null;
    include?: Prisma.PagoInclude<ExtArgs> | null;
    where: Prisma.PagoWhereUniqueInput;
    create: Prisma.XOR<Prisma.PagoCreateInput, Prisma.PagoUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.PagoUpdateInput, Prisma.PagoUncheckedUpdateInput>;
};
export type PagoDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PagoSelect<ExtArgs> | null;
    omit?: Prisma.PagoOmit<ExtArgs> | null;
    include?: Prisma.PagoInclude<ExtArgs> | null;
    where: Prisma.PagoWhereUniqueInput;
};
export type PagoDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PagoWhereInput;
    limit?: number;
};
export type PagoDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PagoSelect<ExtArgs> | null;
    omit?: Prisma.PagoOmit<ExtArgs> | null;
    include?: Prisma.PagoInclude<ExtArgs> | null;
};
