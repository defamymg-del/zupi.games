import { describe, expect, it } from "vitest";
import { addDays, monthGrid, nights, officialUrl, pick } from "./booking";
describe("buscador", () => {
  it("cuadrícula de lunes a domingo", () => { const g = monthGrid(2027, 0); expect(g.indexOf("2027-01-01")).toBe(4); expect(g.length % 7).toBe(0); expect(g.filter(Boolean)).toHaveLength(31); });
  it("noches a través del cambio de hora", () => { expect(nights("2027-03-27", "2027-03-29")).toBe(2); expect(nights("2027-10-30", "2027-11-01")).toBe(2); expect(addDays("2027-02-28", 1)).toBe("2027-03-01"); });
  it("rango: entrada, salida y reinicio", () => {
    const a = pick({ from: null, to: null }, "2027-01-30"); expect(a).toEqual({ from: "2027-01-30", to: null });
    expect(pick(a, "2027-01-31")).toEqual({ from: "2027-01-30", to: "2027-01-31" });
    expect(pick(a, "2027-01-12")).toEqual({ from: "2027-01-12", to: null });
    expect(pick(a, "2027-01-30")).toEqual({ from: "2027-01-30", to: null });
    expect(pick({ from: "2027-01-30", to: "2027-01-31" }, "2027-02-10")).toEqual({ from: "2027-02-10", to: null });
  });
  it("enlace oficial con fechas US y código del hotel", () => {
    const u = new URL(officialUrl({ from: "2027-01-30", to: "2027-01-31", adults: 2, children: 1, rooms: 1 }, "es"));
    expect(u.hostname).toBe("www.marriott.com"); expect(u.searchParams.get("propertyCode")).toBe("VLCAY");
    expect(u.searchParams.get("fromDate")).toBe("01/30/2027"); expect(u.searchParams.get("toDate")).toBe("01/31/2027"); expect(u.searchParams.get("childrenCount")).toBe("1");
  });
  it("sin fechas lleva a la ficha oficial", () => expect(officialUrl({ from: null, to: null, adults: 2, children: 0, rooms: 1 }, "es")).toContain("/hotels/vlcay"));
});
