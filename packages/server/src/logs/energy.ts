import type { DistributionInfo, EnergySeries } from '@viewer/shared';

/** ティックごとのマップのエネルギー。表にない ID は 0 として扱う */
export function buildEnergySeries(maps: number[][][], energy: number[] | null, M: number, dist: DistributionInfo | null): EnergySeries | null {
    if (!energy || M <= 0) return null;
    const total: number[] = [];
    const density: number[] = [];
    const blocks: number[] = [];
    for (const m of maps) {
        let sum = 0, n = 0;
        for (const row of m) {
            for (const b of row) {
                if (b === 0) continue;
                n++;
                sum += energy[b] ?? 0;
            }
        }
        total.push(sum);
        density.push(sum / M);
        blocks.push(n);
    }
    const targetDensity = dist ? dist.target.reduce((a, p, k) => a + (k === 0 ? 0 : p * (energy[k] ?? 0)), 0) : null;
    return { total, density, blocks, targetDensity };
}
