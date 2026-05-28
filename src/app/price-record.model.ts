export interface PriceRecord{
    id?: number;
    catmatCode: string;
    unitPrice: number;
    sourceName: string;
    supplierCnpj?: string;
    reserchDate?: string;
    researchUrl?: string;
    recordType: 'HISTORICAL_PUCHASE'|'ACTIVE_ARP';
    availableQuantity?: number;
    validityDate?: string;
    excudeByCriticalAnalysis?: boolean;
    exclusionJustification?: string;

}
export interface QuotationResponseDto{
    historicalRecords: PriceRecord[];
    activeArps: PriceRecord[];

}