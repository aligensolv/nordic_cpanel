import React from 'react'
import CustomBreadcrumbs from './CustomBreadCrumb'
import { useTranslation } from 'react-i18next'

interface IdentifierProps{
    identifier: string
}

export const AllUserBreadCrumb = () => {
  const [t] = useTranslation()
  return (
    <CustomBreadcrumbs items={[
        {
            path: '/users',
            label: t('all_users')
        }
    ]}/>
  )
}

export const CreateUserBreadCrumb = () => {
  const [t] = useTranslation()
  return (
    <CustomBreadcrumbs items={[
        {
            path: '/users',
            label: t('all_users')
        },
        {
            path: '/users/create',
            label: t('create'),
        }
    ]}/>
  )
}

export const UpdateUserBreadCrumb: React.FC<IdentifierProps> = ({ identifier }) => {
  const [t] = useTranslation()
  return (
    <CustomBreadcrumbs items={[
        {
            path: '/users',
            label: t('all_users'),
        },
        {
            path: null,
            label: identifier
        },
        {
            path: '/users/update',
            label: t('update'),
        }
    ]}/>
  )
}



export const ReadUserBreadCrumb: React.FC<IdentifierProps> = ({ identifier }) => {
  const [t] = useTranslation()
    console.log(identifier);
    
  return (
    <CustomBreadcrumbs items={[
        {
            path: '/users',
            label: t('all_users')
        },
        {
            path: null,
            label: identifier
        },
        {
            path: `/users/read`,
            label: t('read')
        }
    ]}/>
  )
}
