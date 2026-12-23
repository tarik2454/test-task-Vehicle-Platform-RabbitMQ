import { Container } from '@/components/common/Container';
import { PageHeading } from '@/components/common/PageHeading';
import { PageWrapper } from '@/components/common/PageWrapper';

import { VehiclesPage } from './_components';

export default function VehiclesRoute() {
  return (
    <PageWrapper>
      <Container>
        <PageHeading
          title="Машины"
          description="Добавляйте транспорт, связывайте его с пользователями и держите данные в одном списке."
        />
        <VehiclesPage />
      </Container>
    </PageWrapper>
  );
}
