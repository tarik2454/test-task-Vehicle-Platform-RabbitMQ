import { Container } from '@/src/components/common/Container';
import { PageHeading } from '@/src/components/common/PageHeading';
import { PageWrapper } from '@/src/components/common/PageWrapper';

import { UsersPage } from './_components';

export default function UsersRoute() {
  return (
    <PageWrapper>
      <Container>
        <PageHeading
          title="Пользователи"
          description="Создавайте профили, просматривайте актуальные данные и управляйте доступными записями."
        />
        <UsersPage />
      </Container>
    </PageWrapper>
  );
}
