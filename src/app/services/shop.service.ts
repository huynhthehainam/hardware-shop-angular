import { HttpClient } from "@angular/common/http";
import { Inject, Injectable } from "@angular/core";
import { environment } from '../../environments/environment';
import { Observable } from "rxjs";
import { ApiListResponse } from "../models/api-response.model";
import { Shop } from "../models/shop.model";


@Injectable({
  providedIn: 'root'
})
export class ShopService {
  constructor(private httpClient: HttpClient) { }

  getApiUrl(): string {
    return environment.apiUrl;
  }

  getShops(): Observable<ApiListResponse<Shop>> {
    return this.httpClient.get<ApiListResponse<Shop>>(`${environment.apiUrl}/shops`);
  }
}
