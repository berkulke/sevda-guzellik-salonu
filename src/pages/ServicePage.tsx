import { ServiceLandingTemplate } from '../components/ServiceLandingTemplate';
import { SERVICES } from '../data/salonData';

interface ServicePageProps {
  serviceId: string;
}

export function ServicePage({ serviceId }: ServicePageProps) {
  const service = SERVICES.find((s) => s.id === serviceId) ?? SERVICES[0];
  return <ServiceLandingTemplate service={service} />;
}
