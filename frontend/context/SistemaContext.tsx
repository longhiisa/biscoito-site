"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { createClient as createSupabaseBrowserClient } from "@/lib/supabase/client";

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  cargo: string;
  role: "admin" | "usuario";
}

export interface Produto {
  id: string;
  nome: string;
  gramatura: string;
  tipoUnidade: "fardos" | "kg";
  unidadesPorFardo: number;
  precoUnitario: number;
}

export interface ItemRota {
  produtoId: string;
  quantidade: number;
  quantidadeRetornada: number;
}

export interface Rota {
  id: string;
  codigo?: string;
  nomeRota: string;
  entregador: string;
  diaSemana: "Segunda-feira" | "Terça-feira" | "Quarta-feira" | "Quinta-feira" | "Sexta-feira";
  dataSaida: string;
  statusEntrega: "Em Rota" | "Entregue por Inteiro" | "Com Retorno";
  observacaoRetorno?: string;
  itens: ItemRota[];
}

export interface Funcionario {
  id: string;
  nome: string;
  cargo: string;
  departamento: string;
  funcaoPrincipal: string;
  contato: string;
}

export type ProdutoInput = Omit<Produto, "id">;
export type FuncionarioInput = Omit<Funcionario, "id">;
export type RotaUpdateInput = {
  nomeRota: string;
  entregador: string;
  diaSemana: Rota["diaSemana"];
  dataSaida: string;
};

interface SistemaContextType {
  usuario: Usuario | null;
  carregandoDados: boolean;
  erroDados: string | null;
  recarregarDados: () => Promise<void>;
  atualizarUsuario: (login?: string) => Promise<Usuario | null>;
  limparUsuario: () => void;
  produtos: Produto[];
  setProdutos: React.Dispatch<React.SetStateAction<Produto[]>>;
  adicionarProduto: (
    nome: string,
    gramatura: string,
    tipoUnidade: "fardos" | "kg",
    unidadesPorFardo: number,
    precoUnitario: number
  ) => Promise<void>;
  editarProduto: (id: string, dados: ProdutoInput) => Promise<void>;
  excluirProduto: (id: string) => Promise<void>;
  rotas: Rota[];
  adicionarRota: (
    nomeRota: string,
    entregador: string,
    diaSemana: Rota["diaSemana"],
    dataSaida: string,
    itens: { produtoId: string; quantidade: number }[]
  ) => Promise<void>;
  editarRota: (id: string, dados: RotaUpdateInput) => Promise<void>;
  excluirRota: (id: string) => Promise<void>;
  registrarFechamentoRota: (
    rotaId: string,
    statusEntrega: "Entregue por Inteiro" | "Com Retorno",
    retornos: { produtoId: string; quantidadeRetornada: number }[],
    observacaoRetorno: string
  ) => Promise<void>;
  funcionarios: Funcionario[];
  adicionarFuncionario: (dados: FuncionarioInput) => Promise<void>;
  editarFuncionario: (id: string, dados: FuncionarioInput) => Promise<void>;
  excluirFuncionario: (id: string) => Promise<void>;
}

const SistemaContext = createContext<SistemaContextType | null>(null);
const modoDemonstracao = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

function mapProdutoRow(row: {
  id: string;
  nome: string;
  gramatura: string;
  tipo_unidade: string;
  unidades_por_fardo: number;
  preco_unitario: number;
}): Produto {
  return {
    id: row.id,
    nome: row.nome,
    gramatura: row.gramatura,
    tipoUnidade: row.tipo_unidade === "kg" ? "kg" : "fardos",
    unidadesPorFardo: Number(row.unidades_por_fardo),
    precoUnitario: Number(row.preco_unitario),
  };
}

function mapFuncionarioRow(row: {
  id: string;
  nome: string;
  cargo: string;
  departamento: string;
  funcao_principal: string;
  contato: string;
}): Funcionario {
  return {
    id: row.id,
    nome: row.nome,
    cargo: row.cargo,
    departamento: row.departamento,
    funcaoPrincipal: row.funcao_principal,
    contato: row.contato,
  };
}

export function SistemaProvider({ children }: { children: React.ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [funcionarios, setFuncionarios] = useState<Funcionario[]>([]);
  const [rotas, setRotas] = useState<Rota[]>([]);
  const [carregandoDados, setCarregandoDados] = useState(true);
  const [erroDados, setErroDados] = useState<string | null>(null);

  const buscarUsuario = useCallback(async (): Promise<Usuario | null> => {
    if (modoDemonstracao) {
      return {
        id: "demo-user",
        nome: "Usuário de demonstração",
        email: "demo@local",
        cargo: "Acesso de demonstração",
        role: "usuario",
      };
    }

    const supabase = createSupabaseBrowserClient();
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError) throw userError;
    if (!user) return null;

    const { data: perfil, error: perfilError } = await supabase
      .from("profiles")
      .select("id, nome, email, cargo, role")
      .eq("id", user.id)
      .single();

    if (perfilError) throw perfilError;

    return {
      id: perfil.id,
      nome: perfil.nome,
      email: perfil.email,
      cargo: perfil.cargo,
      role: perfil.role === "admin" ? "admin" : "usuario",
    };
  }, []);

  const recarregarDados = useCallback(async () => {
    if (modoDemonstracao) {
      setCarregandoDados(false);
      return;
    }

    setCarregandoDados(true);
    setErroDados(null);

    try {
      const supabase = createSupabaseBrowserClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setProdutos([]);
        setFuncionarios([]);
        setRotas([]);
        return;
      }

      const [produtosRes, funcionariosRes, rotasRes] = await Promise.all([
        supabase
          .from("produtos")
          .select("id, nome, gramatura, tipo_unidade, unidades_por_fardo, preco_unitario")
          .eq("ativo", true)
          .order("created_at", { ascending: true }),
        supabase
          .from("funcionarios")
          .select("id, nome, cargo, departamento, funcao_principal, contato")
          .eq("ativo", true)
          .order("created_at", { ascending: true }),
        supabase
          .from("rotas")
          .select(
            "id, codigo, nome_rota, entregador, dia_semana, data_saida, status_entrega, observacao_retorno, rota_itens(produto_id, quantidade, quantidade_retornada)"
          )
          .order("data_saida", { ascending: false })
          .order("created_at", { ascending: false }),
      ]);

      if (produtosRes.error) throw produtosRes.error;
      if (funcionariosRes.error) throw funcionariosRes.error;
      if (rotasRes.error) throw rotasRes.error;

      setProdutos((produtosRes.data ?? []).map(mapProdutoRow));
      setFuncionarios((funcionariosRes.data ?? []).map(mapFuncionarioRow));
      setRotas(
        (rotasRes.data ?? []).map((r) => ({
          id: r.id,
          codigo: r.codigo,
          nomeRota: r.nome_rota,
          entregador: r.entregador,
          diaSemana: r.dia_semana as Rota["diaSemana"],
          dataSaida: r.data_saida,
          statusEntrega: r.status_entrega as Rota["statusEntrega"],
          observacaoRetorno: r.observacao_retorno ?? undefined,
          itens: (r.rota_itens ?? []).map((item) => ({
            produtoId: item.produto_id,
            quantidade: Number(item.quantidade),
            quantidadeRetornada: Number(item.quantidade_retornada),
          })),
        }))
      );
    } catch (error) {
      console.error("Erro ao carregar dados do Supabase:", error);
      setErroDados("Não foi possível carregar os dados do servidor. Tente recarregar a página.");
    } finally {
      setCarregandoDados(false);
    }
  }, []);

  const atualizarUsuario = useCallback(
    async (login?: string) => {
      const perfil = modoDemonstracao
        ? {
            id: "demo-user",
            nome: login?.trim() || "Usuário de demonstração",
            email: login?.trim() || "demo@local",
            cargo: "Acesso de demonstração",
            role: "usuario" as const,
          }
        : await buscarUsuario();
      setUsuario(perfil);
      if (perfil) {
        await recarregarDados();
      }
      return perfil;
    },
    [buscarUsuario, recarregarDados]
  );

  const limparUsuario = useCallback(() => {
    setUsuario(null);
    setProdutos([]);
    setFuncionarios([]);
    setRotas([]);
  }, []);

  useEffect(() => {
    let ativo = true;

    void buscarUsuario()
      .then(async (perfil) => {
        if (!ativo) return;
        setUsuario(perfil);
        if (perfil) {
          await recarregarDados();
        } else {
          setCarregandoDados(false);
        }
      })
      .catch((error: unknown) => {
        console.error("Não foi possível carregar o perfil autenticado:", error);
        if (ativo) setCarregandoDados(false);
      });

    return () => {
      ativo = false;
    };
  }, [buscarUsuario, recarregarDados]);

  // --- PRODUTOS CRUD ---
  const adicionarProduto = async (
    nome: string,
    gramatura: string,
    tipoUnidade: "fardos" | "kg",
    unidadesPorFardo: number,
    precoUnitario: number
  ) => {
    const supabase = createSupabaseBrowserClient();
    const { data, error } = await supabase
      .from("produtos")
      .insert({
        nome: nome.trim(),
        gramatura: gramatura.trim(),
        tipo_unidade: tipoUnidade,
        unidades_por_fardo: unidadesPorFardo,
        preco_unitario: precoUnitario,
      })
      .select("id, nome, gramatura, tipo_unidade, unidades_por_fardo, preco_unitario")
      .single();

    if (error) throw new Error("Não foi possível cadastrar o produto.");
    setProdutos((prev) => [...prev, mapProdutoRow(data)]);
  };

  const editarProduto = async (id: string, dados: ProdutoInput) => {
    const supabase = createSupabaseBrowserClient();
    const { data, error } = await supabase
      .from("produtos")
      .update({
        nome: dados.nome.trim(),
        gramatura: dados.gramatura.trim(),
        tipo_unidade: dados.tipoUnidade,
        unidades_por_fardo: dados.unidadesPorFardo,
        preco_unitario: dados.precoUnitario,
      })
      .eq("id", id)
      .select("id, nome, gramatura, tipo_unidade, unidades_por_fardo, preco_unitario")
      .single();

    if (error) throw new Error("Não foi possível atualizar o produto.");
    const atualizado = mapProdutoRow(data);
    setProdutos((prev) => prev.map((p) => (p.id === id ? atualizado : p)));
  };

  const excluirProduto = async (id: string) => {
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.from("produtos").delete().eq("id", id);

    if (error) {
      if (error.code === "23503") {
        throw new Error("Este produto está vinculado a rotas existentes e não pode ser excluído.");
      }
      throw new Error("Não foi possível excluir o produto.");
    }
    setProdutos((prev) => prev.filter((p) => p.id !== id));
  };

  // --- ROTAS CRUD ---
  const adicionarRota = async (
    nomeRota: string,
    entregador: string,
    diaSemana: Rota["diaSemana"],
    dataSaida: string,
    itens: { produtoId: string; quantidade: number }[]
  ) => {
    const supabase = createSupabaseBrowserClient();
    const { data: rotaCriada, error: rotaError } = await supabase
      .from("rotas")
      .insert({
        nome_rota: nomeRota.trim(),
        entregador: entregador.trim(),
        dia_semana: diaSemana,
        data_saida: dataSaida,
        status_entrega: "Em Rota",
      })
      .select("id, codigo, nome_rota, entregador, dia_semana, data_saida, status_entrega, observacao_retorno")
      .single();

    if (rotaError) throw new Error("Não foi possível lançar a rota.");

    const itensAgrupados = Array.from(
      itens.reduce((mapa, item) => {
        mapa.set(item.produtoId, (mapa.get(item.produtoId) ?? 0) + item.quantidade);
        return mapa;
      }, new Map<string, number>())
    ).map(([produtoId, quantidade]) => ({
      rota_id: rotaCriada.id,
      produto_id: produtoId,
      quantidade,
      quantidade_retornada: 0,
    }));

    if (itensAgrupados.length > 0) {
      const { error: itensError } = await supabase.from("rota_itens").insert(itensAgrupados);
      if (itensError) {
        await supabase.from("rotas").delete().eq("id", rotaCriada.id);
        throw new Error("Não foi possível salvar os itens da rota.");
      }
    }

    const novaRota: Rota = {
      id: rotaCriada.id,
      codigo: rotaCriada.codigo,
      nomeRota: rotaCriada.nome_rota,
      entregador: rotaCriada.entregador,
      diaSemana: rotaCriada.dia_semana as Rota["diaSemana"],
      dataSaida: rotaCriada.data_saida,
      statusEntrega: rotaCriada.status_entrega as Rota["statusEntrega"],
      observacaoRetorno: rotaCriada.observacao_retorno ?? undefined,
      itens: itensAgrupados.map((i) => ({
        produtoId: i.produto_id,
        quantidade: i.quantidade,
        quantidadeRetornada: 0,
      })),
    };
    setRotas((prev) => [novaRota, ...prev]);
  };

  const editarRota = async (id: string, dados: RotaUpdateInput) => {
    const supabase = createSupabaseBrowserClient();
    const { data, error } = await supabase
      .from("rotas")
      .update({
        nome_rota: dados.nomeRota.trim(),
        entregador: dados.entregador.trim(),
        dia_semana: dados.diaSemana,
        data_saida: dados.dataSaida,
      })
      .eq("id", id)
      .select("id, codigo, nome_rota, entregador, dia_semana, data_saida, status_entrega, observacao_retorno")
      .single();

    if (error) throw new Error("Não foi possível atualizar os dados da rota.");

    setRotas((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              codigo: data.codigo,
              nomeRota: data.nome_rota,
              entregador: data.entregador,
              diaSemana: data.dia_semana as Rota["diaSemana"],
              dataSaida: data.data_saida,
            }
          : r
      )
    );
  };

  const excluirRota = async (id: string) => {
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.from("rotas").delete().eq("id", id);
    if (error) throw new Error("Não foi possível excluir a rota.");
    setRotas((prev) => prev.filter((r) => r.id !== id));
  };

  const registrarFechamentoRota = async (
    rotaId: string,
    statusEntrega: "Entregue por Inteiro" | "Com Retorno",
    retornos: { produtoId: string; quantidadeRetornada: number }[],
    observacaoRetorno: string
  ) => {
    const supabase = createSupabaseBrowserClient();

    const { error: rotaError } = await supabase
      .from("rotas")
      .update({
        status_entrega: statusEntrega,
        observacao_retorno: observacaoRetorno.trim() || null,
      })
      .eq("id", rotaId);

    if (rotaError) throw new Error("Não foi possível registrar o fechamento da rota.");

    const rotaAtual = rotas.find((r) => r.id === rotaId);
    if (rotaAtual) {
      const updates = rotaAtual.itens.map((item) => {
        const ret = retornos.find((r) => r.produtoId === item.produtoId);
        const qtdRet =
          statusEntrega === "Entregue por Inteiro"
            ? 0
            : Math.min(Math.max(ret?.quantidadeRetornada ?? 0, 0), item.quantidade);

        return supabase
          .from("rota_itens")
          .update({ quantidade_retornada: qtdRet })
          .eq("rota_id", rotaId)
          .eq("produto_id", item.produtoId);
      });

      const results = await Promise.all(updates);
      const failed = results.find((res) => res.error);
      if (failed?.error) throw new Error("Não foi possível atualizar as devoluções dos itens.");
    }

    setRotas((prev) =>
      prev.map((rota) => {
        if (rota.id !== rotaId) return rota;
        return {
          ...rota,
          statusEntrega,
          observacaoRetorno,
          itens: rota.itens.map((item) => {
            const ret = retornos.find((r) => r.produtoId === item.produtoId);
            return {
              ...item,
              quantidadeRetornada:
                statusEntrega === "Entregue por Inteiro"
                  ? 0
                  : Math.min(Math.max(ret?.quantidadeRetornada ?? 0, 0), item.quantidade),
            };
          }),
        };
      })
    );
  };

  // --- FUNCIONÁRIOS CRUD ---
  const adicionarFuncionario = async (dados: FuncionarioInput) => {
    const supabase = createSupabaseBrowserClient();
    const { data, error } = await supabase
      .from("funcionarios")
      .insert({
        nome: dados.nome.trim(),
        cargo: dados.cargo.trim(),
        departamento: dados.departamento.trim(),
        funcao_principal: dados.funcaoPrincipal.trim(),
        contato: dados.contato.trim(),
      })
      .select("id, nome, cargo, departamento, funcao_principal, contato")
      .single();

    if (error) throw new Error("Não foi possível cadastrar o colaborador.");
    setFuncionarios((prev) => [...prev, mapFuncionarioRow(data)]);
  };

  const editarFuncionario = async (id: string, dados: FuncionarioInput) => {
    const supabase = createSupabaseBrowserClient();
    const { data, error } = await supabase
      .from("funcionarios")
      .update({
        nome: dados.nome.trim(),
        cargo: dados.cargo.trim(),
        departamento: dados.departamento.trim(),
        funcao_principal: dados.funcaoPrincipal.trim(),
        contato: dados.contato.trim(),
      })
      .eq("id", id)
      .select("id, nome, cargo, departamento, funcao_principal, contato")
      .single();

    if (error) throw new Error("Não foi possível atualizar o colaborador.");
    const atualizado = mapFuncionarioRow(data);
    setFuncionarios((prev) => prev.map((f) => (f.id === id ? atualizado : f)));
  };

  const excluirFuncionario = async (id: string) => {
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.from("funcionarios").delete().eq("id", id);
    if (error) throw new Error("Não foi possível excluir o colaborador.");
    setFuncionarios((prev) => prev.filter((f) => f.id !== id));
  };

  return (
    <SistemaContext.Provider
      value={{
        usuario,
        carregandoDados,
        erroDados,
        recarregarDados,
        atualizarUsuario,
        limparUsuario,
        produtos,
        setProdutos,
        adicionarProduto,
        editarProduto,
        excluirProduto,
        rotas,
        adicionarRota,
        editarRota,
        excluirRota,
        registrarFechamentoRota,
        funcionarios,
        adicionarFuncionario,
        editarFuncionario,
        excluirFuncionario,
      }}
    >
      {children}
    </SistemaContext.Provider>
  );
}

export const useSistema = () => {
  const context = useContext(SistemaContext);
  if (!context) throw new Error("useSistema deve ser usado dentro de SistemaProvider");
  return context;
};
