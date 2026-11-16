import { siAndroid, siAngular, siApachetomcat, siDocker, siDotnet, siGit, siHtml5, siJavascript, siJsonwebtokens, siKotlin, siLaravel, siLivewire, siMysql, siOpenapiinitiative, siOpenjdk, siPhp, siRabbitmq, siRedis, siSpringboot, siSqlite, siTailwindcss, siTypescript, siVuedotjs, siC } from 'simple-icons';

const ICONS = [siAndroid, siAngular, siApachetomcat, siDocker, siDotnet, siGit, siHtml5, siJavascript, siJsonwebtokens, siKotlin, siLaravel, siLivewire, siMysql, siOpenapiinitiative, siOpenjdk, siPhp, siRabbitmq, siRedis, siSpringboot, siSqlite, siTailwindcss, siTypescript, siVuedotjs, siC];

export const TECH_ICON_PATHS: Record<string, string> = Object.fromEntries(
    ICONS.map((icon) => [icon.slug, icon.path]),
);