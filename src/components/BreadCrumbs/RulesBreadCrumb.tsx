import React from 'react';
import CustomBreadcrumbs from './CustomBreadCrumb';
import { useTranslation } from 'react-i18next';

interface IdentifierProps {
  identifier: string;
}

export const AllRulesBreadCrumb = () => {
  const [t] = useTranslation()
  return (
    <CustomBreadcrumbs items={[
      {
        path: '/rules',
        label: t('all_rules'),
      },
    ]}/>
  );
};

export const CreateRuleBreadCrumb = () => {
  const [t] = useTranslation()
  return (
    <CustomBreadcrumbs items={[
      {
        path: '/rules',
        label: t('all_rules'),
      },
      {
        path: '/rules/create',
        label: t('create'),
      },
    ]}/>
  );
};

export const UpdateRuleBreadCrumb: React.FC<IdentifierProps> = ({ identifier }) => {
  const [t] = useTranslation()
  return (
    <CustomBreadcrumbs items={[
      {
        path: '/rules',
        label: t('all_rules'),
      },
      {
        path: null,
        label: identifier,
      },
      {
        path: '/rules/update',
        label: t('update'),
      },
    ]}/>
  );
};

export const ReadRuleBreadCrumb: React.FC<IdentifierProps> = ({ identifier }) => {
  const [t] = useTranslation()
  return (
    <CustomBreadcrumbs items={[
      {
        path: '/rules',
        label: t('all_rules'),
      },
      {
        path: null,
        label: identifier,
      },
      {
        path: `/rules/read`,
        label: t('read'),
      },
    ]}/>
  );
};
