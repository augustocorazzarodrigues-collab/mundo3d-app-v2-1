import PageHeader from '@/components/PageHeader';
import DataTable from '@/components/DataTable';
import { clientes } from '@/data/data';
export default function Page(){return <><PageHeader eyebrow="Módulo" title="Clientes" description="Base comercial de clientes com origem, status e dados de contato."/><DataTable columns={[{ key: 'cliente', label: 'Cliente' },{ key: 'contato', label: 'Contato' },{ key: 'telefone', label: 'Telefone' },{ key: 'email', label: 'E-mail' },{ key: 'cidade', label: 'Cidade' },{ key: 'uf', label: 'UF' },{ key: 'status', label: 'Status', type: 'badge' },{ key: 'origem', label: 'Origem' }]} rows={clientes}/></>;}
