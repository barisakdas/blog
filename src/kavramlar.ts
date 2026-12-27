/**
 * Aynı şeyi anlatan sözler. Biri aranınca diğerini kullanan yazılar da bulunur.
 * Türkçe karaktersiz ve küçük harfle yazılır. Sözün eki olabilir: "geri al", "geri almak" ile de eşleşir.
 * Sonuna boşluk konursa yalnızca o kelimenin kendisi eşleşir: "ai ".
 */
export const KAVRAMLAR: string[][] = [
  ['geri al', 'geri don', 'geri dondur', 'rollback', 'roll back', 'rolled back', 'revert', 'go back', 'undo ', 'onceki surum', 'eski surum', 'eski haline'],
  ['canliya al', 'canliya cik', 'yayina al', 'dagitim', 'deploy', 'release', 'rollout'],
  ['canlida', 'canli ortam', 'production', 'prod '],
  ['yapay zeka', 'artificial intelligence', 'ai ', 'llm', 'dil model', 'ajan', 'agent', 'claude', 'chatgpt', 'gpt', 'copilot'],
  ['kod inceleme', 'code review', 'review', 'incele', 'gozden gecir', 'onay', 'approv'],
  ['kabul olcut', 'kabul kriter', 'acceptance', 'requirement', 'gereksinim'],
  ['test', 'verif', 'dogrula', 'tdd '],
  ['kuyruk', 'kuyrug', 'queue', 'rabbitmq', 'kafka', 'mesaj', 'asenkron', 'async', 'event'],
  ['iki kez', 'twice', 'same message', 'iki kere', 'iki defa', 'tekrar tekrar', 'cift kayit', 'mukerrer', 'idempoten', 'duplicate'],
  ['veritaban', 'veri taban', 'database', 'db ', 'sql', 'postgres', 'tablo'],
  ['sutun', 'kolon', 'column', 'sema degis', 'schema change', 'migration', 'migrasyon'],
  ['gecit', 'gateway', 'api kapi', 'tek kapi'],
  ['kimlik', 'authentication', 'auth ', 'login', 'giris yap', 'oturum', 'yetki'],
  ['istek sinir', 'rate limit', 'throttl'],
  ['mikroservis', 'microservice', 'service', 'servis'],
  ['mimari', 'architecture', 'sistem tasarim', 'sistem duzen'],
  ['arayuz', 'frontend', 'front end', 'on yuz', 'onyuz', 'ui '],
  ['konteyner', 'container', 'docker'],
  ['kubernetes', 'k8s', 'kubectl', 'aks '],
  ['bulut', 'cloud', 'azure', 'aws '],
  ['kademeli', 'gradual', 'canary', 'rolling', 'blue green'],
  ['hata', 'bug ', 'error', 'fail', 'crash', 'broke', 'ariza', 'sorun', 'bozul', 'cokme', 'coktu', 'patla'],
  ['mobil oyun', 'oyun', 'game', 'unity', 'godot'],
  ['guvenlik', 'security', 'guvenli '],
  ['surum', 'versiyon', 'version'],
  ['performans', 'yavas', 'hizlandir', 'performance'],
  ['izleme', 'monitoring', 'log ', 'gozlem', 'observability'],
];
