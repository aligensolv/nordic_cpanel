import React from 'react';
import CustomBreadcrumbs from './CustomBreadCrumb';
import { useTranslation } from 'react-i18next';

interface IdentifierProps {
  identifier: string;
}

export const AllViolationsBreadCrumb = () => {
  const [t] = useTranslation()
  return (
    <CustomBreadcrumbs items={[
      {
        path: '/violations',
        label: t('all_violations'),
      },
    ]}/>
  );
};

export const CreateViolationBreadCrumb = () => {
  const [t] = useTranslation()
  return (
    <CustomBreadcrumbs items={[
      {
        path: '/violations',
        label: t('all_violations'),
      },
      {
        path: '/violations/create',
        label: t('create'),
      },
    ]}/>
  );
};

export const UpdateViolationBreadCrumb: React.FC<IdentifierProps> = ({ identifier }) => {
  const [t] = useTranslation()
  return (
    <CustomBreadcrumbs items={[
      {
        path: '/violations',
        label: t('all_violations'),
      },
      {
        path: null,
        label: identifier,
      },
      {
        path: '/violations/update',
        label: t('update'),
      },
    ]}/>
  );
};

export const ViewViolationBreadCrumb: React.FC<IdentifierProps> = ({ identifier }) => {
  const [t] = useTranslation()
  return (
    <CustomBreadcrumbs items={[
      {
        path: '/violations',
        label: t('all_violations'),
      },
      {
        path: null,
        label: identifier,
      },
      {
        path: `/violations/view`,
        label: t('view'),
      },
    ]}/>
  );
};
