"use client"

import { Building2, FilePen, ShieldAlert } from "lucide-react"
import { useMemo, useState } from "react"

import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { clubFeeTable, clubFeesPage } from "@/content/pages/clubs"
import { leagueLicenceFees } from "@/content/pricing"

const gbp = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 })

/** Placement fee = 10% of first-year contract value, never below the platform minimum. */
function placementFee(contract: number) {
  return Math.max(clubFeesPage.minimumFee, Math.round(contract * clubFeesPage.rate))
}

export function ClubFees() {
  const [contract, setContract] = useState(clubFeesPage.calculatorDefault)
  const tenPercent = useMemo(() => Math.round(contract * clubFeesPage.rate), [contract])
  const fee = placementFee(contract)
  const minimumApplies = tenPercent < clubFeesPage.minimumFee

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="gap-0 rounded-[24px] border-[#E2E8F0] p-7 shadow-none">
          <Building2 className="size-6 text-primary" strokeWidth={2} aria-hidden />
          <h3 className="font-display mt-5 text-xl/7 font-bold text-secondary">{clubFeesPage.licence.title}</h3>
          <p className="mt-2 text-sm/5 text-[#45556C]">{clubFeesPage.licence.description}</p>
        </Card>
        <Card className="gap-0 rounded-[24px] border-[#E2E8F0] p-7 shadow-none">
          <FilePen className="size-6 text-primary" strokeWidth={2} aria-hidden />
          <h3 className="font-display mt-5 text-xl/7 font-bold text-secondary">{clubFeesPage.claim.title}</h3>
          <p className="mt-2 text-sm/5 text-[#45556C]">{clubFeesPage.claim.description}</p>
        </Card>
        <Card className="gap-0 rounded-[24px] border-[#E2E8F0] p-7 shadow-none">
          <ShieldAlert className="size-6 text-primary" strokeWidth={2} aria-hidden />
          <h3 className="font-display mt-5 text-xl/7 font-bold text-secondary">{clubFeesPage.directContact.title}</h3>
          <p className="mt-2 text-sm/5 text-[#45556C]">{clubFeesPage.directContact.description}</p>
        </Card>
      </div>

      <div className="overflow-hidden rounded-[24px] border border-[#E2E8F0] bg-white">
        <div className="border-b border-[#E2E8F0] bg-[#F5F7FA] px-6 py-4">
          <p className="text-xs/4 font-bold tracking-[0.05em] text-[#62748E] uppercase">League licence fees (by name)</p>
          <p className="mt-1 text-sm text-[#45556C]">International league fees are to be confirmed.</p>
        </div>
        <Table className="sm:table-fixed">
          <TableHeader className="bg-white [&_tr]:border-0">
            <TableRow className="border-0 hover:bg-transparent">
              <TableHead className="h-10 px-6 text-xs/4 font-bold tracking-[0.05em] text-[#62748E] uppercase">
                League
              </TableHead>
              <TableHead className="h-10 px-6 text-xs/4 font-bold tracking-[0.05em] text-[#62748E] uppercase">
                Annual licence fee
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {leagueLicenceFees.map((row) => (
              <TableRow key={row.league} className="border-t border-[#F1F5F9] hover:bg-transparent">
                <TableCell className="px-6 py-3.5 text-sm/5 font-semibold text-primary">{row.league}</TableCell>
                <TableCell className="px-6 py-3.5 text-sm/5 font-bold text-primary">{row.fee}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Card className="gap-0 rounded-[24px] border-0 bg-primary p-8 text-white shadow-none">
        <p className="text-xs/4 font-bold tracking-[0.16em] uppercase">{clubFeesPage.calculatorTitle}</p>
        <p className="mt-2 text-sm text-white/70">The club pays Clearing+ on signing. We allocate 5% to the grassroots club nominated by the player.</p>
        <div className="mt-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm/5 text-white/55">{clubFeesPage.calculatorValueLabel}</p>
            <p className="font-display text-3xl/9 font-extrabold">{gbp.format(contract)}</p>
          </div>
          <div className="text-right">
            <p className="text-sm/5 text-white/55">{clubFeesPage.calculatorFeeLabel}</p>
            <p className="font-display text-3xl/9 font-extrabold">{gbp.format(fee)}</p>
          </div>
        </div>
        <Label htmlFor="club-fee-contract" className="sr-only">
          {clubFeesPage.calculatorValueLabel}
        </Label>
        <Slider
          id="club-fee-contract"
          className="mt-6 **:data-[slot=slider-track]:bg-white/25 **:data-[slot=slider-range]:bg-white **:data-[slot=slider-thumb]:border-white"
          min={10000}
          max={150000}
          step={1000}
          value={[contract]}
          onValueChange={(value) => setContract(value[0] ?? contract)}
        />
        <p className="mt-3 text-xs/4 text-white/50" aria-live="polite">
          {minimumApplies
            ? `The ${gbp.format(clubFeesPage.minimumFee)} minimum applies (10% would be ${gbp.format(tenPercent)}).`
            : `Placement fee is ${gbp.format(fee)} (10% of first-year contract value).`}
        </p>
      </Card>

      <div className="overflow-hidden rounded-[24px] border border-[#E2E8F0] bg-white">
        <Table className="sm:table-fixed">
          <TableHeader className="bg-[#F5F7FA] [&_tr]:border-0">
            <TableRow className="border-0 hover:bg-transparent">
              {clubFeeTable.columns.map((column) => (
                <TableHead
                  key={column}
                  className="h-10 px-6 text-xs/4 font-bold tracking-[0.05em] text-[#62748E] uppercase"
                >
                  {column}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {clubFeeTable.rows.map((contractValue) => (
              <TableRow key={contractValue} className="border-t border-[#F1F5F9] hover:bg-transparent">
                <TableCell className="px-6 py-3.5 text-sm/5 font-semibold text-primary">
                  {gbp.format(contractValue)}
                </TableCell>
                <TableCell className="px-6 py-3.5 text-sm/5 text-[#62748E]">
                  {gbp.format(Math.round(contractValue * clubFeesPage.rate))}
                </TableCell>
                <TableCell className="px-6 py-3.5 text-sm/5 font-bold text-primary">
                  {gbp.format(placementFee(contractValue))}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
