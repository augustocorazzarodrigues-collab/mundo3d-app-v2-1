import PageHeader from '@/components/PageHeader';
import DataTable from '@/components/DataTable';
import { maquinas } from '@/data/data';
export default function Page(){return <><PageHeader eyebrow="Módulo" title="Máquinas" description="Cadastro de impressoras com custo/hora, status e potência."/><DataTable columns={[{ key: 'maquina', label: 'Máquina' },{ key: 'modelo', label: 'Modelo' },{ key: 'areaUtil', label: 'Área Útil' },{ key: 'materialCompativel', label: 'Material Compatível' },{ key: 'status', label: 'Status', type: 'badge' },{ key: 'horasUso', label: 'Horas de Uso' },{ key: 'proximaManutencao', label: 'Próx. Manutenção' },{ key: 'potencia', label: 'Potência (W)' },{ key: 'custoHora', label: 'Custo Hora', type: 'currency' }]} rows={maquinas}/></>;}
