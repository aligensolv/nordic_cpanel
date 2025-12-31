import React from 'react';
import CustomBreadcrumbs from './CustomBreadCrumb';
import { useTranslation } from 'react-i18next';

interface IdentifierProps {
  identifier: string;
}

export const AllCarsBreadCrumb = () => {
  const [t] = useTranslation()
  return (
    <CustomBreadcrumbs items={[
      {
        path: '/cars',
        label: t('all_cars'),
      },
    ]}/>
  );
};

export const CreateCarBreadCrumb = () => {
  const [t] = useTranslation()
  return (
    <CustomBreadcrumbs items={[
      {
        path: '/cars',
        label: t('all_cars'),
      },
      {
        path: '/cars/create',
        label: t('create'),
      },
    ]}/>
  );
};

export const UpdateCarBreadCrumb: React.FC<IdentifierProps> = ({ identifier }) => {
  const [t] = useTranslation()
  return (
    <CustomBreadcrumbs items={[
      {
        path: '/cars',
        label: t('all_cars'),
      },
      {
        path: null,
        label: identifier,
      },
      {
        path: '/cars/update',
        label: t('update'),
      },
    ]}/>
  );
};

export const ViewCarBreadCrumb: React.FC<IdentifierProps> = ({ identifier }) => {
  const [t] = useTranslation()
  return (
    <CustomBreadcrumbs items={[
      {
        path: '/cars',
        label: t('all_cars'),
      },
      {
        path: null,
        label: identifier,
      },
      {
        path: `/cars/view`,
        label: t('view'),
      },
    ]}/>
  );
};
