export type AppRelease = {
    version: string;
    file: string;
    fileName: string;
    size: string;
    minAndroid: string;
    releasedAt: string;
    notes: string;
};

export const appReleases: AppRelease[] = [
    {
        version: '1.0.1',
        file: '/versions/vynl-app-1.0.1.apk',
        fileName: 'vynl-app-1.0.1.apk',
        size: '4,8 MB',
        minAndroid: '7.0+',
        releasedAt: '26/12/2026',
        notes: 'Build debug instalável. Para publicar em lojas ou distribuir, gere um release assinado no Android Studio.',
    },
];

export const webRelease = {
    repository: 'https://github.com/wagner123782/Vynl-Player-web',
    repositoryLabel: 'wagner123782/Vynl-Player-web',
    download: 'https://github.com/wagner123782/Vynl-Player-web/archive/refs/heads/main.zip',
    branch: 'main',
    notes: 'O download é o código-fonte no GitHub — não há instalador. Requisitos e comandos em',
};
