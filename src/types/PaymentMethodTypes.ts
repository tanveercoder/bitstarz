export interface PaymentMethod {
  id: string;
  image_src: string;
  image_alt: string;
  type_name: string;
  fee: string;
  processing_time: string;
  limit_per_transaction: string;
  has_signup_button: boolean;
}

export interface PaymentSection {
  title: string;
  methods: PaymentMethod[];
}

export interface PaymentMethodsData {
  pageTitle: string;
  introText: string;
  sections: PaymentSection[];
}
