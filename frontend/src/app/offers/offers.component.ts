import { OffersService } from './offers.service';

export class OffersComponent {
  private service = new OffersService();
  offers: any[] = [];

  async init() {
    this.offers = await this.service.getAll();
    this.render();
  }

  async addOffer(offer: any) {
    await this.service.create(offer);
    await this.init();
  }

  async updateOffer(id: string, data: any) {
    await this.service.update(id, data);
    await this.init();
  }

  async deleteOffer(id: string) {
    await this.service.delete(id);
    await this.init();
  }

  render() {
    console.log(this.offers);
    // Ici tu peux manipuler le DOM ou afficher tes offres dans ton HTML
  }
}
