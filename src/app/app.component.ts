import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { QuotationService } from './quotation.service';
import { PriceRecord } from './price-record.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit{
  
  title = 'cotacao-web';

  //variaveis para armazenar o retorno da api java QuotatioReponseDTO
  historicalRecords: PriceRecord[] = [];
  activeArps: PriceRecord[] = [];
  loading: boolean = false;
  errorMessage: string | null = null; 

  //injeção do serviço como parametro do construtor
  constructor(private QuotationService: QuotationService){}

  ngOnInit(): void {
    this.sendMockQuotation();
  }
//metodo para simular o preechimento, com uma lista de itens por catmat
  sendMockQuotation(): void{
    this.loading = true;

    const mockData: PriceRecord[] = [
      //preço dentro da margem
      {catmatCode: "464374", unitPrice: 4500.00, sourceName: "Compra Federal", recordType: "HISTORICAL_PUCHASE" },
      //preço fora da margem
      {catmatCode: "464374", unitPrice: 12000.00, sourceName: "Fornecedor Local", recordType: "HISTORICAL_PUCHASE"} 
    ];
      //envio dos dados para o quotation.service.ts
    this.QuotationService.processQuotation(mockData).subscribe({
      next: (response) => {
        this.historicalRecords = response.historicalRecords;
        this.activeArps = response.activeArps;
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = error.message;
        this.loading = false;
      } 
    });  
  
  }
}
