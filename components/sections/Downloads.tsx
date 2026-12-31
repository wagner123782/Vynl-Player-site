import { appRelease, nativeRelease, webRelease } from '../../lib/releases';
import {
    IconAndroid,
    IconArrowRight,
    IconDownload,
    IconGlobe,
    IconSmartphone,
    IconStar,
} from '../icons';

const primaryButton =
    'inline-flex items-center gap-2 rounded-md border-2 border-ink bg-ink px-5 py-3 text-sm font-semibold text-paper shadow-[4px_4px_0_0_var(--color-pink)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--color-pink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-0 active:shadow-none';

const secondaryButton =
    'group inline-flex items-center gap-2 rounded-md border-2 border-ink bg-white px-4 py-3 text-sm font-semibold text-ink shadow-[4px_4px_0_0_var(--color-ink)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-butter hover:shadow-[6px_6px_0_0_var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:translate-y-0 active:shadow-none';

const card =
    'flex h-full flex-col rounded-xl border-2 border-ink bg-white p-6 shadow-[5px_5px_0_0_var(--color-ink)] transition duration-200 hover:-translate-y-1 hover:shadow-[8px_8px_0_0_var(--color-ink)] sm:p-7';

const tile =
    'flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border-2 border-ink text-ink shadow-[2px_2px_0_0_var(--color-ink)]';

const metaBox = 'mt-5 grid gap-3 rounded-lg border-2 border-dashed border-ink/40 px-4 py-3';

const metaLabel = 'font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ash';

const metaValue = 'mt-0.5 break-words text-[13px] font-semibold text-ink';

const darkStat = 'rounded-lg border border-paper/25 bg-paper/5 px-3 py-2.5';

const darkStatLabel = 'font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-paper/55';

const darkStatValue = 'mt-1 break-words font-mono text-[13px] font-bold text-paper';

export default function Downloads() {
    return (
        <section
            id="download"
            className="scroll-mt-20 border-t-2 border-ink bg-violet-soft bg-dots py-16 sm:py-20"
        >
            <div className="mx-auto max-w-5xl px-4 sm:px-6">
                <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="inline-flex w-fit items-center gap-2 rounded-md border-2 border-ink bg-pink px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink shadow-[2px_2px_0_0_var(--color-ink)]">
                            <span aria-hidden className="inline-block h-1.5 w-1.5 bg-current" />
                            Downloads
                        </p>
                        <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.05] tracking-[-0.02em] text-ink sm:text-5xl">
                            Escolha e baixe.
                        </h2>
                        <p className="mt-3 max-w-md text-base leading-7 text-ash">
                            Três versões, o mesmo player. Sem conta e sem anúncios.
                        </p>
                    </div>
                    <p className="w-fit shrink-0 -rotate-1 rounded-md border-2 border-ink bg-butter px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink shadow-[2px_2px_0_0_var(--color-ink)]">
                        Grátis · Android e PC
                    </p>
                </div>

                <article className="relative mt-10 overflow-hidden rounded-2xl border-2 border-ink bg-ink p-6 text-paper shadow-[8px_8px_0_0_var(--color-pink)] sm:p-8 lg:p-10">
                    <IconStar
                        aria-hidden
                        className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rotate-12 text-paper/10"
                    />
                    <IconStar
                        aria-hidden
                        className="pointer-events-none absolute -bottom-8 right-40 h-24 w-24 -rotate-12 text-paper/10"
                    />
                    <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
                        <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2.5">
                                <span className="inline-flex items-center gap-2 rounded-md border-2 border-ink bg-lime px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink shadow-[2px_2px_0_0_var(--color-pink)]">
                                    <IconSmartphone className="h-3.5 w-3.5" />
                                    Novo · Flutter
                                </span>
                                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-paper/60">
                                    Android · offline
                                </span>
                            </div>

                            <h3 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-paper sm:text-4xl">
                                App nativo
                            </h3>
                            <p className="mt-2 max-w-md text-sm leading-6 text-paper/70">
                                Player offline em Flutter, feito para Android, linux, Windows e Mac
                                basta apenas compiliar Sua biblioteca no aparelho, sem conta e sem
                                nuvem.
                            </p>

                            <dl className="mt-6 grid max-w-md grid-cols-3 gap-3">
                                <div className={darkStat}>
                                    <dt className={darkStatLabel}>Versão</dt>
                                    <dd className={darkStatValue}>v{nativeRelease.version}</dd>
                                </div>
                                <div className={`${darkStat} col-span-2 sm:col-span-1`}>
                                    <dt className={darkStatLabel}>Tamanho</dt>
                                    <dd className={darkStatValue}>
                                        {nativeRelease.size ?? 'Em breve'}
                                    </dd>
                                </div>
                                <div className={`${darkStat} col-span-3 sm:col-span-1`}>
                                    <dt className={darkStatLabel}>Arquivo</dt>
                                    <dd className={darkStatValue}>APK</dd>
                                </div>
                            </dl>

                            <div className="mt-7 flex flex-wrap items-center gap-3">
                                {nativeRelease.available ? (
                                    <>
                                        <a
                                            href={nativeRelease.file}
                                            download={nativeRelease.fileName}
                                            className="inline-flex items-center gap-2 rounded-md border-2 border-ink bg-lime px-6 py-3.5 text-sm font-semibold text-ink shadow-[4px_4px_0_0_var(--color-pink)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-[6px_6px_0_0_var(--color-pink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper active:translate-y-0 active:shadow-none"
                                        >
                                            <IconDownload className="h-4 w-4" />
                                            Baixar APK
                                        </a>
                                        <a
                                            href={nativeRelease.repository}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group inline-flex items-center gap-2 rounded-md border-2 border-paper/80 px-6 py-3.5 text-sm font-semibold text-paper transition-all duration-200 hover:-translate-y-0.5 hover:bg-paper hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper active:translate-y-0"
                                        >
                                            Ver no GitHub
                                            <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                                        </a>
                                    </>
                                ) : (
                                    <a
                                        href={nativeRelease.repository}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 rounded-md border-2 border-ink bg-lime px-6 py-3.5 text-sm font-semibold text-ink shadow-[4px_4px_0_0_var(--color-pink)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-[6px_6px_0_0_var(--color-pink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper active:translate-y-0 active:shadow-none"
                                    >
                                        Ver no GitHub
                                        <IconArrowRight className="h-4 w-4" />
                                    </a>
                                )}
                            </div>
                            <p className="mt-4 break-all font-mono text-[10px] text-paper/50">
                                {nativeRelease.fileName}
                            </p>
                        </div>

                        <div aria-hidden className="relative mx-auto hidden w-52 sm:block lg:w-60">
                            <div className="absolute -inset-5 rounded-full border-2 border-dashed border-paper/25" />
                            <div
                                className="relative aspect-square animate-[vinyl_28s_linear_infinite] rounded-full border-2 border-paper/70"
                                style={{
                                    background:
                                        'repeating-radial-gradient(circle at center, #191919 0px, #191919 2px, #35342d 3px, #191919 4px)',
                                }}
                            >
                                <div className="absolute inset-[30%] flex items-center justify-center rounded-full border-2 border-ink bg-pink">
                                    <span className="font-display text-xl font-extrabold tracking-tight text-ink">
                                        VYNL
                                    </span>
                                </div>
                                <div className="absolute inset-[47%] rounded-full border-2 border-ink bg-paper" />
                            </div>
                            <span className="absolute -right-1 -top-1 rotate-6 rounded-md border-2 border-ink bg-butter px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink shadow-[2px_2px_0_0_var(--color-pink)]">
                                Offline
                            </span>
                        </div>
                    </div>
                </article>

                <div className="mt-5 grid gap-5 md:grid-cols-2">
                    <article className={card}>
                        <div className="flex items-start justify-between gap-3">
                            <span className={`${tile} bg-sky`}>
                                <IconAndroid className="h-5 w-5" />
                            </span>
                            <span className="rounded-md border-2 border-ink bg-white px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink shadow-[2px_2px_0_0_var(--color-ink)]">
                                PWA + APK
                            </span>
                        </div>
                        <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-ink">
                            App PWA
                        </h3>
                        <p className="mt-1.5 text-sm leading-6 text-ash">
                            Instale pelo navegador ou use o APK Android.
                        </p>
                        <dl className={`${metaBox} grid-cols-3 bg-sky-soft`}>
                            <div>
                                <dt className={metaLabel}>Versão</dt>
                                <dd className={metaValue}>v{appRelease.version}</dd>
                            </div>
                            <div>
                                <dt className={metaLabel}>Tamanho</dt>
                                <dd className={metaValue}>{appRelease.size}</dd>
                            </div>
                            <div>
                                <dt className={metaLabel}>Android</dt>
                                <dd className={metaValue}>{appRelease.minAndroid}</dd>
                            </div>
                        </dl>
                        <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                            <a
                                href={appRelease.file}
                                download={appRelease.fileName}
                                className={primaryButton}
                            >
                                <IconDownload className="h-4 w-4" />
                                Baixar APK
                            </a>
                            <a
                                href={appRelease.repository}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={secondaryButton}
                            >
                                GitHub
                                <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                            </a>
                        </div>
                    </article>

                    <article className={card}>
                        <div className="flex items-start justify-between gap-3">
                            <span className={`${tile} bg-butter`}>
                                <IconGlobe className="h-5 w-5" />
                            </span>
                            <span className="rounded-md border-2 border-ink bg-white px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink shadow-[2px_2px_0_0_var(--color-ink)]">
                                PHP + SQLite
                            </span>
                        </div>
                        <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-ink">
                            Versão web
                        </h3>
                        <p className="mt-1.5 text-sm leading-6 text-ash">
                            No seu computador ou servidor, pelo navegador.
                        </p>
                        <dl className={`${metaBox} grid-cols-2 bg-butter-soft`}>
                            <div>
                                <dt className={metaLabel}>Branch</dt>
                                <dd className={metaValue}>{webRelease.branch}</dd>
                            </div>
                            <div>
                                <dt className={metaLabel}>Formato</dt>
                                <dd className={metaValue}>ZIP / Git</dd>
                            </div>
                        </dl>
                        <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                            <a
                                href={webRelease.download}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={primaryButton}
                            >
                                <IconDownload className="h-4 w-4" />
                                Baixar ZIP
                            </a>
                            <a
                                href={webRelease.repository}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={secondaryButton}
                            >
                                GitHub
                                <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                            </a>
                        </div>
                    </article>
                </div>

                <p className="mt-6 font-mono text-[11px] leading-5 text-ash">
                    Requisitos: Android 7.0+ nos apps · PHP 8+ com SQLite na web.
                </p>
            </div>
        </section>
    );
}
