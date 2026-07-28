import { zodResolver } from '@hookform/resolvers/zod';
import { FormProvider, useForm } from 'react-hook-form';

import { Button, PasswordField, TextField } from '@repo/ui';

import { useTranslation } from 'react-i18next';

import { useState } from 'react';
import { loginSchema, type LoginFormValues } from '../schemas/login.schema';
import { MvMButton } from '@/app/layouts/components/mvm-button';

export function LoginForm() {
  const { t } = useTranslation('auth');
  const { t: tc } = useTranslation('common');
  const { t: tv } = useTranslation('validation');
  const [loading, setLoading] = useState(false);
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),

    defaultValues: {
      server: '',
      username: '',
      password: '',
    },

    mode: 'onSubmit',
  });

  const onSubmit = async (values: LoginFormValues) => {
    console.log(values);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 3000);

    // next:
    // auth.api.ts
    // login request
  };

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <TextField
          control={form.control}
          name="server"
          label={t('form.server')}
          placeholder={t('form.placeHolder.server')}
          autoComplete="server"
          errorFormatter={tv}
        />

        <TextField
          control={form.control}
          name="username"
          label={t('form.username')}
          placeholder={t('form.placeHolder.username')}
          autoComplete="username"
          errorFormatter={tv}
        />

        <PasswordField
          control={form.control}
          name="password"
          label={t('form.password')}
          placeholder={t('form.placeHolder.password')}
          errorFormatter={tv}
        />

        <Button
          type="submit"
          disabled={form.formState.isSubmitting}
          className="
    h-14
    w-full
    rounded-2xl

    bg-primary
    text-base
    font-semibold

    transition-all
    duration-300

    hover:-translate-y-0.5
    hover:shadow-xl
    hover:shadow-primary/30
    hover:brightness-110

    active:translate-y-0
    active:scale-[0.98]

    disabled:pointer-events-none
    disabled:opacity-60
    cursor-pointer
  "
        >
          {loading ? tc('btn.waiting') : tc('btn.login')}
        </Button>
        <MvMButton type="button" action="call" loading={true}>Call</MvMButton>
        <MvMButton type="button" action="hangup" >Hangup</MvMButton>
        <MvMButton type="button" action="ringing" >Ring</MvMButton>
        <MvMButton type="button" action="accept" >Accept</MvMButton>
        <MvMButton type="button" action="danger" >Danger</MvMButton>
        <MvMButton type="button" action="default" >Default</MvMButton>
        <MvMButton type="button" action="hold" >Hold</MvMButton>
        <MvMButton type="button" action="reject" >Reject</MvMButton>
        <MvMButton type="button" action="resume" >Resume</MvMButton>
        <MvMButton type="button" action="success" >Success</MvMButton>
        <MvMButton type="button" action="warning" >Warning</MvMButton>
      </form>
    </FormProvider>
  );
}
