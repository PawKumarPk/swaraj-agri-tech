import { AfterViewInit, Component, ElementRef, HostListener, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { NavbarComponent, NavigationLanguage } from './navbar/navbar.component';

type ProductType = 'vegetable' | 'field' | 'exotic';
type ProductTypeFilter = 'all' | ProductType;
type CropFilter = 'all' | 'Bhendi' | 'Chilli' | 'Tomato' | 'Brinjal' | 'Onion' | 'Melons' | 'Exotic';
type Language = 'en' | 'hi' | 'mr';
type InfraKey = 'molecular' | 'tissue' | 'pathology' | 'processing' | 'farms';

interface Product {
  id: number;
  name: string;
  crop: string;
  type: ProductType;
  picking: string;
  size: string;
  color: string;
  habit: string;
  remark: string;
  img: string;
  desc: string;
}

interface Infrastructure {
  title: string;
  img: string;
  desc: string;
  features: string[];
}

interface Translation {
  navHome: string;
  navAbout: string;
  navInfra: string;
  navProducts: string;
  navNews: string;
  navContact: string;
  heroTitle1: string;
  heroDesc1: string;
}

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  imports: [NavbarComponent],
})
export class App implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('statsSection') private statsSection?: ElementRef<HTMLElement>;

  readonly products: Product[] = [
    {
      id: 1,
      name: 'Swaraj Okra',
      crop: 'Bhendi',
      type: 'vegetable',
      picking: '44 - 48 Days',
      size: '12 - 14 cm',
      color: 'Attractive Dark Green',
      habit: 'Medium tall with medium short internodes',
      remark: 'High tolerance to YVMV & OeLCV',
      img: 'https://images.unsplash.com/photo-1425543103986-22abb7d7e8d2?auto=format&fit=crop&w=800&q=80',
      desc: 'High-yielding okra hybrid renowned for dark green tender pods and strong virus resistance.',
    },
    {
      id: 2,
      name: 'Swaraj Chilli',
      crop: 'Chilli',
      type: 'vegetable',
      picking: '65 - 70 Days',
      size: '10 - 12 cm',
      color: 'Glossy Dark Green to Deep Red',
      habit: 'Vigorous semi-erect plant with dense canopy',
      remark: 'Excellent pungency & tolerance to Leaf Curl',
      img: 'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=800&q=80',
      desc: 'Dual-purpose fresh green and dry red chilli hybrid with superior fruit setting in high temperatures.',
    },
    {
      id: 3,
      name: 'Swaraj Tomato',
      crop: 'Tomato',
      type: 'vegetable',
      picking: '60 - 65 Days',
      size: '90 - 100 gm',
      color: 'Deep Red, Firm Oval-Round',
      habit: 'Determinate vigorous foliage cover',
      remark: 'Tolerance to TYLCV & long-distance transport',
      img: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80',
      desc: 'Heavy-bearing tomato hybrid engineered for firmness, uniform ripening, and superior shelf life.',
    },
    {
      id: 4,
      name: 'Swaraj Brinjal F1',
      crop: 'Brinjal',
      type: 'vegetable',
      picking: '55 - 60 Days',
      size: '70 - 85 gm',
      color: 'Glossy Purple with Green Calyx',
      habit: 'Semi-spreading vigorous plant',
      remark: 'High cluster bearing & bacterial wilt tolerance',
      img: 'https://images.unsplash.com/photo-1615484477778-ca3b77940c25?auto=format&fit=crop&w=800&q=80',
      desc: 'Farmer-favorite brinjal variety delivering continuous pickings and attractive market-ready fruits.',
    },
    {
      id: 5,
      name: 'Swaraj Red Onion',
      crop: 'Onion',
      type: 'vegetable',
      picking: '110 - 120 Days',
      size: '60 - 75 gm (Globe)',
      color: 'Attractive Dark Red',
      habit: 'Strong upright tubular foliage',
      remark: 'Low bolting & excellent storage stability',
      img: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=800&q=80',
      desc: 'Uniform red onion selection offering tight neck closure and high market acceptability.',
    },
    {
      id: 6,
      name: 'Swaraj Watermelon',
      crop: 'Melons',
      type: 'vegetable',
      picking: '75 - 80 Days',
      size: '6 - 8 kg',
      color: 'Dark Green Stripes / Deep Crimson Flesh',
      habit: 'Strong vine with good foliage cover',
      remark: '12.5% - 13% TSS sweetness & tough rind',
      img: 'https://images.unsplash.com/photo-1589984662646-e7b2e4962f18?auto=format&fit=crop&w=800&q=80',
      desc: 'High-profit icebox/oblong watermelon hybrid prized for crispy sweet flesh and long transportability.',
    },
    {
      id: 7,
      name: 'Swaraj Bitter Gourd',
      crop: 'Melons',
      type: 'vegetable',
      picking: '50 - 55 Days',
      size: '24 - 28 cm',
      color: 'Dark Green with Sharp Spines',
      habit: 'Early vigorous climber',
      remark: 'High tolerance to Downey Mildew',
      img: 'https://images.unsplash.com/photo-1628773822503-930a7eaecf80?auto=format&fit=crop&w=800&q=80',
      desc: 'High-yielding bitter gourd / cucurbit hybrid delivering uniform dark green fruits with excellent keeping quality.',
    },
    {
      id: 8,
      name: 'Swaraj Broccoli',
      crop: 'Exotic',
      type: 'exotic',
      picking: '65 - 70 Days',
      size: '450 - 550 gm Head',
      color: 'Bluish Dark Green Dome',
      habit: 'Compact upright plant',
      remark: 'Tight beads & heat adaptability',
      img: 'https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?auto=format&fit=crop&w=800&q=80',
      desc: 'Premium exotic broccoli hybrid with compact dome-shaped heads suited for commercial urban markets.',
    },
    {
      id: 9,
      name: 'Swaraj Gold Baby Corn',
      crop: 'Exotic',
      type: 'field',
      picking: '52 - 58 Days',
      size: '8 - 10 cm Cob',
      color: 'Creamy Yellow Tender Cobs',
      habit: 'Tall sturdy stalk with 2-3 cobs/plant',
      remark: 'Uniform cob size & high fodder value',
      img: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=800&q=80',
      desc: 'Dual-benefit field crop hybrid giving crisp baby corn cobs plus nutritious green fodder.',
    },
  ];

  readonly infraData: Record<InfraKey, Infrastructure> = {
    molecular: {
      title: 'Product Information',
      img: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=900&q=80',
      desc: 'Contact Swaraj AgriTech for available crop varieties, pack details, and product guidance.',
      features: [
        'Crop-wise product information',
        'Availability guidance',
        'Pack-size enquiries',
        'Dealer support',
      ],
    },
    tissue: {
      title: 'Farmer Crop Guidance',
      img: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=80',
      desc: 'Speak with the team for general crop guidance and the next steps for product enquiries.',
      features: [
        'Crop selection support',
        'Season-based enquiries',
        'Product usage information',
        'Direct WhatsApp support',
      ],
    },
    pathology: {
      title: 'Quality & Availability',
      img: 'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=900&q=80',
      desc: 'Confirm current product specifications and stock availability directly with Swaraj AgriTech.',
      features: [
        'Current stock confirmation',
        'Pack and quantity information',
        'Delivery-area enquiries',
        'Product documentation',
      ],
    },
    processing: {
      title: 'Dealer & Distributor Support',
      img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80',
      desc: 'Connect with Swaraj AgriTech for dealership, distribution, and supply enquiries.',
      features: [
        'Dealer enquiries',
        'Area-based availability',
        'Bulk-order discussion',
        'Direct team coordination',
      ],
    },
    farms: {
      title: 'Hyderabad Office',
      img: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80',
      desc: 'Swaraj AgriTech is located in Musheerabad, Hyderabad, Telangana.',
      features: [
        'Musheerabad, Hyderabad',
        'Pin Code 500029',
        'Telangana, India',
        'Email and WhatsApp support',
      ],
    },
  };

  private readonly translations: Record<Language, Translation> = {
    en: {
      navHome: 'Home',
      navAbout: 'About Us',
      navInfra: 'Services',
      navProducts: 'Products',
      navNews: 'News & Events',
      navContact: 'Partnership & Contact',
      heroTitle1: 'Seeds for a Better Future',
      heroDesc1:
        'Discover Swaraj AgriTech agricultural products and connect with our team for availability and dealer support.',
    },
    hi: {
      navHome: 'होम',
      navAbout: 'हमारे बारे में',
      navInfra: 'सेवाएं',
      navProducts: 'उत्पाद',
      navNews: 'समाचार और कार्यक्रम',
      navContact: 'साझेदारी और संपर्क',
      heroTitle1: 'बेहतर भविष्य के लिए उन्नत बीज',
      heroDesc1:
        'स्वराज एग्रीटेक कृषि उत्पादों की जानकारी और उपलब्धता के लिए हमारी टीम से सीधे संपर्क करें।',
    },
    mr: {
      navHome: 'मुख्यपृष्ठ',
      navAbout: 'आमच्याबद्दल',
      navInfra: 'सेवा',
      navProducts: 'उत्पादने',
      navNews: 'बातम्या व उपक्रम',
      navContact: 'भागीदारी व संपर्क',
      heroTitle1: 'उज्ज्वल भविष्यासाठी दर्जेदार बियाणे',
      heroDesc1:
        'स्वराज एग्रीटेक कृषी उत्पादांची माहिती आणि उपलब्धतेसाठी आमच्या टीमशी संपर्क साधा.',
    },
  };

  readonly cropFilters: { value: CropFilter; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'Bhendi', label: 'Bhendi (Okra)' },
    { value: 'Chilli', label: 'Chilli' },
    { value: 'Tomato', label: 'Tomato' },
    { value: 'Brinjal', label: 'Brinjal' },
    { value: 'Onion', label: 'Onion' },
    { value: 'Melons', label: 'Melons & Gourds' },
    { value: 'Exotic', label: 'Exotic & Corn' },
  ];

  readonly infraTabs: { key: InfraKey; label: string }[] = [
    { key: 'molecular', label: 'Product Information' },
    { key: 'tissue', label: 'Crop Guidance' },
    { key: 'pathology', label: 'Quality & Availability' },
    { key: 'processing', label: 'Dealer Support' },
    { key: 'farms', label: 'Office Location' },
  ];

  activeType: ProductTypeFilter = 'all';
  activeCrop: CropFilter = 'all';
  activeInfra: InfraKey = 'molecular';
  currentSlide = 0;
  currentLanguage: Language = 'en';
  searchQuery = '';
  selectedProduct: Product | null = null;
  toastMessage = '';
  readonly statTargets = [1, 1, 1, 1, 50029, 8341770066];
  statValues = [0, 0, 0, 0, 0, 0];

  private slideTimer?: ReturnType<typeof setInterval>;
  private toastTimer?: ReturnType<typeof setTimeout>;
  private counterTimer?: ReturnType<typeof setInterval>;
  private statsObserver?: IntersectionObserver;
  private countersStarted = false;

  get t(): Translation {
    return this.translations[this.currentLanguage];
  }

  get selectedInfrastructure(): Infrastructure {
    return this.infraData[this.activeInfra];
  }

  get filteredProducts(): Product[] {
    const query = this.searchQuery.trim().toLowerCase();
    return this.products.filter((product) => {
      const matchesType = this.activeType === 'all' || product.type === this.activeType;
      const matchesCrop = this.activeCrop === 'all' || product.crop === this.activeCrop;
      const matchesSearch =
        product.name.toLowerCase().includes(query) || product.crop.toLowerCase().includes(query);
      return matchesType && matchesCrop && matchesSearch;
    });
  }

  @HostListener('document:click', ['$event'])
  handleSectionNavigation(event: MouseEvent): void {
    if (!(event.target instanceof Element)) return;

    const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link) return;

    const targetId = link.getAttribute('href')?.slice(1);
    if (!targetId) return;

    const target = document.getElementById(targetId);
    if (!target) return;

    event.preventDefault();
    if (this.selectedProduct) this.closeProduct();

    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${targetId}`);
  }

  ngOnInit(): void {
    this.slideTimer = setInterval(() => {
      this.currentSlide = (this.currentSlide + 1) % 3;
    }, 5500);
  }

  ngAfterViewInit(): void {
    if (typeof IntersectionObserver === 'undefined' || !this.statsSection) return;

    this.statsObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          this.startCounters();
          this.statsObserver?.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    this.statsObserver.observe(this.statsSection.nativeElement);
  }

  ngOnDestroy(): void {
    if (this.slideTimer) clearInterval(this.slideTimer);
    if (this.toastTimer) clearTimeout(this.toastTimer);
    if (this.counterTimer) clearInterval(this.counterTimer);
    this.statsObserver?.disconnect();
  }

  setLanguage(language: NavigationLanguage): void {
    this.currentLanguage = language as Language;
  }

  setType(type: ProductTypeFilter): void {
    this.activeType = type;
  }

  setCrop(crop: CropFilter): void {
    this.activeCrop = crop;
  }

  setSearch(event: Event): void {
    this.searchQuery = (event.target as HTMLInputElement).value;
  }

  openProduct(product: Product): void {
    this.selectedProduct = product;
  }

  closeProduct(): void {
    this.selectedProduct = null;
  }

  closeModalOnBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.closeProduct();
  }

  submitContact(event: SubmitEvent): void {
    event.preventDefault();
    (event.target as HTMLFormElement).reset();
    this.showToast('✅ Thank you! Our Hyderabad agronomy & partnership team will contact you shortly.');
  }

  submitNewsletter(event: SubmitEvent): void {
    event.preventDefault();
    (event.target as HTMLFormElement).reset();
    this.showToast('🌱 Subscribed! You will receive Swaraj AgriTech crop updates and event invites.');
  }

  private startCounters(): void {
    if (this.countersStarted) return;
    this.countersStarted = true;
    const steps = this.statTargets.map((target) => Math.max(1, Math.ceil(target / 45)));

    this.counterTimer = setInterval(() => {
      this.statValues = this.statValues.map((value, index) =>
        Math.min(value + steps[index], this.statTargets[index]),
      );
      if (this.statValues.every((value, index) => value === this.statTargets[index])) {
        if (this.counterTimer) clearInterval(this.counterTimer);
      }
    }, 28);
  }

  private showToast(message: string): void {
    this.toastMessage = message;
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.toastMessage = '';
    }, 4000);
  }
}
