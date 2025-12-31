import React from 'react';
import CustomBreadcrumbs from './CustomBreadCrumb';
import { useTranslation } from 'react-i18next';

interface IdentifierProps {
  identifier: string;
}

export const AllPlacesBreadCrumb = () => {
  const [t] = useTranslation()
  return (
    <CustomBreadcrumbs items={[
      {
        path: '/places',
        label: t('all_places'),
      },
    ]}/>
  );
};

export const CreatePlaceBreadCrumb = () => {
  const [t] = useTranslation()
  return (
    <CustomBreadcrumbs items={[
      {
        path: '/places',
        label: t('all_places'),
      },
      {
        path: '/places/create',
        label: t('create'),
      },
    ]}/>
  );
};

export const UpdatePlaceBreadCrumb: React.FC<IdentifierProps> = ({ identifier }) => {
  const [t] = useTranslation()
  return (
    <CustomBreadcrumbs items={[
      {
        path: '/places',
        label: t('all_places'),
      },
      {
        path: null,
        label: identifier,
      },
      {
        path: '/places/update',
        label: t('update'),
      },
    ]}/>
  );
};

export const ReadPlaceBreadCrumb: React.FC<IdentifierProps> = ({ identifier }) => {
  const [t] = useTranslation()
  return (
    <CustomBreadcrumbs items={[
      {
        path: '/places',
        label: t('all_places'),
      },
      {
        path: null,
        label: identifier,
      },
      {
        path: `/places/read`,
        label: t('view'),
      },
    ]}/>
  );
};
