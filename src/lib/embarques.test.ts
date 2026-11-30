import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { isOpen, type Equipment } from "./embarques";

const equipment: Equipment = {
  id: "item",
  project_id: "project",
  equipamento: "Item",
  posicao: null,
  valor_unitario: 0,
  quantidade: 1,
  data_producao: null,
  status_producao: null,
  data_embarque: null,
  status_embarque: "Não expedido",
  tipo: "Equipamento",
  data_faturamento: null,
  frete: null,
  peso: null,
  volume: null,
  observacao: null,
  nota: null,
  veiculo: null,
  romaneio: "NOK",
  painel: "NOK",
  custo: "NOK",
  fluxo: "NOK",
};

describe("Todos em aberto", () => {
  test("inclui Não expedido sem data, com data passada ou futura", () => {
    for (const data_embarque of [null, "2000-01-01", "2100-01-01"]) {
      assert.equal(isOpen({ ...equipment, data_embarque }), true);
    }
  });
  test("exclui Expedido e Cancelado", () => {
    assert.equal(isOpen({ ...equipment, status_embarque: "Expedido" }), false);
    assert.equal(isOpen({ ...equipment, status_embarque: "Cancelado" }), false);
  });
});
