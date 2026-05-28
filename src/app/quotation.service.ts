import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PriceRecord, QuotationResponseDto } from './price-record.model';


@Injectable({
  providedIn: 'root'
})
export class QuotationService {

  private apiUrl = 'http://localHost:8080/api/quotation/process';



  constructor(private http: HttpClient) {  }

  processQuotation(records: PriceRecord[]): Observable<QuotationResponseDto> {
    return this.http.post<QuotationResponseDto>(this.apiUrl, records);
  } 
}
