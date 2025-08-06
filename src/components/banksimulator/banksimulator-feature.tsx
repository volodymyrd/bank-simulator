import { WalletButton } from '../solana/solana-provider'
import { BanksimulatorCreate, BanksimulatorProgram, BanksimulatorProgramExplorerLink } from './banksimulator-ui'
import { AppHero } from '../app-hero'
import { useWalletUi } from '@wallet-ui/react'

export default function BanksimulatorFeature() {
  const { account } = useWalletUi()

  if (!account) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="hero py-[64px]">
          <div className="hero-content text-center">
            <WalletButton />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      <AppHero title="Banksimulator" subtitle={'Run the program by clicking the "Run program" button.'}>
        <p className="mb-6">
          <BanksimulatorProgramExplorerLink />
        </p>
        <BanksimulatorCreate />
      </AppHero>
      <BanksimulatorProgram />
    </div>
  )
}
