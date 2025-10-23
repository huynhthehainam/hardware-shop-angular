import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShopService } from '../../services/shop.service';

@Component({
  standalone: true,
  selector: 'app-sample-page',
  imports: [CommonModule],
  templateUrl: './sample-page.html',
  styleUrls: ['./sample-page.scss']
})
export class SamplePage implements OnInit {
  constructor(private shopService: ShopService) { }
  ngOnInit(): void {
    const apiUrl = this.shopService.getApiUrl();
    console.log('API URL from ShopService:', apiUrl);
    this.shopService.getShops().subscribe(shops => {
      console.log('Shops:', shops);
    })
  }

}
