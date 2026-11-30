## Beautiful proofs from the CITI department

This selection was written with GitHub Copilot from the cited papers. The proofs and references should be verified. Each problem is an invitation to think independently before discovering its proof.

### Proof 1 — When does an additional nuisance parameter cost no information?

**Available from:** 2026-11-30

**Source.** S. Fortunati, J.-P. Delmas and E. Ollila, [*Nuisance parameters and elliptically symmetric distributions: a geometric approach to parametric and semiparametric efficiency*](https://arxiv.org/abs/2506.23213), Lemmas II.1 and II.2.

**Notation.** Let $H$ be the Hilbert space of centered real-valued functions in $L^2(P_0)$. Let $T_2,T_3$ be closed subspaces, with $T_2$ finite-dimensional, and let $s\in H^q$. Projections of vectors are taken componentwise. Write
$$
t=s-\Pi(s\mid T_2),\quad
\bar s=s-\Pi(s\mid T_2+T_3),\quad
I_2=E_0[tt^T],\quad I_{23}=E_0[\bar s\bar s^T].
$$
The sum $T_2+T_3$ is closed because $T_2$ is finite-dimensional.

**Statement.** Prove that $I_{23}=I_2$ if and only if every component of $t$ is orthogonal to $T_3$.

**Proof.**

Set $A=(T_2+T_3)\cap T_2^\perp$ and $B=T_2^\perp\cap T_3^\perp$. The sum $T_2+T_3=T_2\oplus A$ is orthogonal. Therefore, with $p=\Pi(t\mid A)$, we have $\bar s=t-p$ and $\bar s\perp p$ componentwise. Consequently
$$
I_2=I_{23}+E_0[pp^T].
$$
The last matrix vanishes exactly when $p=0$, since its trace is $\sum_j\|p_j\|_H^2$.

Now $T_2^\perp=A\oplus B$. Indeed, if $f\in T_2^\perp$, put $a=\Pi(f\mid T_2+T_3)$. Then $f-a\perp T_2+T_3$, so $f-a\in B$, and $a=f-(f-a)\in T_2^\perp$, so $a\in A$. The two spaces are orthogonal. As each $t_j$ belongs to $T_2^\perp$, its projection onto $A$ is zero exactly when $t_j\in B$, which is equivalent to $t_j\perp T_3$.

**Why this is a beautiful proof.** A statistical question about information loss becomes a Pythagorean identity in a Hilbert space. The additional nuisance parameter costs nothing exactly when the already-adjusted score is orthogonal to its tangent space.

### Proof 2 — An infinite-dimensional nuisance absorbed by scale

**Available from:** 2026-11-30

**Source.** Fortunati, Delmas and Ollila, [*Nuisance parameters and elliptically symmetric distributions*](https://arxiv.org/abs/2506.23213), Proposition IV.1.

**Notation and admitted results.** In the real elliptically symmetric model of the paper, write $\Sigma_0=s_0V$, with $m$-dimensional location $\mu$ and shape $V$. Let $Q$ be the squared radial variable and $u$ the independent uniform direction on $S^{m-1}$, so $E[u]=0$ and $E[uu^T]=I_m/m$. Assume the regularity and moment hypotheses of Proposition IV.1, including $E[Q]=m$, $E[Q^2]<\infty$ and finite $\alpha(\bar g_0)$.

We use the score formulas and projection identities from the paper. In particular, with $\psi(Q)=Q\bar\varphi_0(Q)$ and $M$ the shape-parameter matrix defined there,
$$
s_\mu=\sqrt Q\,\bar\varphi_0(Q)\Sigma_0^{-1/2}u,\quad
s_s=\frac{\psi(Q)-m}{2s_0},\quad
s_V=\frac12M(V^{-1/2}\otimes V^{-1/2})\operatorname{vec}(\psi(Q)uu^T-I_m).
$$
The unrestricted radial tangent space $T_{g^u}$ consists of centered square-integrable functions of $Q$, with projection given by conditional expectation. The scale tangent space is $T_s=\operatorname{span}\{s_s\}\subset T_{g^u}$. The paper gives
$$
\Pi(s_V\mid T_s)=\frac{M\operatorname{vec}(V^{-1})}{2m}(\psi(Q)-m).
$$
It also gives $T_{g^u}=T_{\bar g^c}\oplus\operatorname{span}\{Q-m\}$ and that the residual of $s_s$ after projection onto $T_{\bar g^c}$ is a nonzero multiple of $Q-m$.

**Statement.** Show that the efficient score for location and shape is the same when projecting out scale alone, the unrestricted radial nuisance alone, or scale together with the constrained radial nuisance. Hence the corresponding efficient information matrices coincide.

**Proof.**

By independence and $E[u]=0$, $E[s_\mu\mid Q]=0$. Thus $s_\mu$ is orthogonal to $T_{g^u}$ and also to $T_s$.

For the shape score, $E[uu^T\mid Q]=I_m/m$ gives
$$
E[s_V\mid Q]
=\frac12M(V^{-1/2}\otimes V^{-1/2})\operatorname{vec}(I_m)\frac{\psi(Q)-m}{m}
=\frac{M\operatorname{vec}(V^{-1})}{2m}(\psi(Q)-m).
$$
This is exactly $\Pi(s_V\mid T_s)$. Therefore the projections of the joint score onto $T_s$ and $T_{g^u}$ coincide.

The admitted decomposition and nonzero scale residual imply $T_s+T_{\bar g^c}=T_{g^u}$. Thus the third projection is the same as well. Subtracting these projections produces identical efficient scores, and taking their covariance matrices gives identical information matrices. In particular the location score remains $s_\mu$, while the shape score is
$$
\bar s_V=\frac12\psi(Q)M(V^{-1/2}\otimes V^{-1/2})
\operatorname{vec}(uu^T-I_m/m).
$$
The location and shape blocks are uncorrelated by the symmetry of $u$.

**Why this is a beautiful proof.** Two conditional expectations show that the effect of an infinite-dimensional radial nuisance is already captured by a single scale direction. The apparently surprising adaptivity result is therefore a geometric consequence of radial-angular independence.

### Proof 3 — The invariant distribution of an importance countdown chain

**Available from:** 2026-11-30

**Source.** C. Andral, R. Douc, H. Marival and C. P. Robert, [*The Importance Markov Chain*](https://arxiv.org/abs/2207.08271), Propositions 1 and 3.

**Notation.** Let $\pi\ll\tilde\pi$ be probability measures, $\kappa>0$, and $Q$ a Markov kernel invariant for $\tilde\pi$. Let $\tilde R(x,\cdot)$ be a probability on $\mathbb N_0$ with mean $\kappa\,d\pi/d\tilde\pi(x)$. Put $\rho(x)=\tilde R(x,\{1,2,\ldots\})$ and, where $\rho(x)>0$, $R(x,n)=\tilde R(x,n+1)/\rho(x)$; choose $R$ arbitrarily elsewhere.

Let $S$ be the rejection kernel obtained by following $Q$ until a state is accepted with probability $\rho$. Assume it is a Markov kernel on the relevant states. Define the extended kernel
$$
Ph(x,n)=\mathbf1_{\{n\ge1\}}h(x,n-1)
+\mathbf1_{\{n=0\}}\int S(x,dx')\sum_{j\ge0}R(x',j)h(x',j)
$$
and the measure
$$
\bar\pi(h)=\frac1\kappa\sum_{k\ge0}\int\tilde\pi(dx)\,
\rho(x)R(x,\{k,k+1,\ldots\})h(x,k).
$$

**Statement.** Prove that $\bar\pi P=\bar\pi$ and that the first marginal of $\bar\pi$ is $\pi$.

**Proof.**

First, $S$ satisfies $Sf=Q(\rho f)+Q((1-\rho)Sf)$ for nonnegative bounded $f$. Integrating against the invariant measure $\tilde\pi$ and subtracting the finite quantity $\tilde\pi(Sf)$ gives
$$
\int \tilde\pi(dx)\rho(x)Sf(x)=\int\tilde\pi(dx)\rho(x)f(x).
$$
Monotone convergence extends this identity to nonnegative $f$. Moreover, $\tilde\pi(\rho)>0$: otherwise the mean of $\tilde R$ would vanish almost everywhere, contradicting its integral $\kappa>0$.

Apply $P$ to nonnegative $h$. The countdown term at level $j$ contributes the tail $R(x,\{j+1,j+2,\ldots\})$. The renewal term, using the identity above, contributes $R(x,j)$. Their sum is $R(x,\{j,j+1,\ldots\})$, so $\bar\pi Ph=\bar\pi h$.

Finally, Tonelli's theorem gives, for measurable $A$,
$$
\bar\pi(A\times\mathbb N_0)
=\frac1\kappa\int_A\tilde\pi(dx)\sum_{n\ge1}n\tilde R(x,n)
=\pi(A).
$$
Taking $A$ to be the whole space also proves that $\bar\pi$ is a probability.

**Why this is a beautiful proof.** The invariant measure is a balance of countdown and renewal flows: a tail probability plus one point mass reconstructs the previous tail. The target marginal follows directly from the prescribed mean number of repetitions.

### Proof 4 — The smallest possible variance of an integer

**Available from:** 2026-11-30

**Source.** Andral, Douc, Marival and Robert, [*The Importance Markov Chain*](https://arxiv.org/abs/2207.08271), Section 4.6.1.

**Statement.** Let $N$ be an integer-valued square-integrable random variable with mean $\rho\ge0$. Put $a=\rho-\lfloor\rho\rfloor$. Prove that
$$
\operatorname{Var}(N)\ge a(1-a),
$$
and exhibit a distribution attaining the bound.

**Proof.**

Let $m=\lfloor\rho\rfloor$. Because $N$ is integer-valued, $(N-m)(N-m-1)\ge0$ almost surely. Taking expectations and using $E[N-m]=a$ yields
$$
E[(N-m)^2]\ge a.
$$
Therefore $\operatorname{Var}(N)=E[(N-m)^2]-a^2\ge a(1-a)$. Equality is attained by $N=m+B$ with $B$ Bernoulli of parameter $a$; this includes the integer case $a=0$.

**Why this is a beautiful proof.** An elementary fact about integers becomes a sharp variance bound after taking expectations. The optimal distribution places all its mass on the two integers surrounding the desired mean.

### Proof 5 — The variational gap vanishes with more importance samples

**Available from:** 2026-11-30

**Source.** B.-E. Chérief-Abdellatif, R. Douc, A. Doucet and H. Marival, [*On the asymptotics of importance weighted variational inference*](https://arxiv.org/abs/2501.08477), Lemmas 1 and 3.

**Notation and assumptions.** Let $X_i$ be i.i.d. under $P_\star$. For fixed $\theta_\star,\varphi$, let $r_x(z)=p_{\theta_\star}(z\mid x)/q_\varphi(z\mid x)>0$, and, conditionally on $X_i=x$, let $Z_i^\ell$ be i.i.d. from $q_\varphi(\cdot\mid x)$. Assume $E[r_x(Z)\mid x]=1$, $E_\star E[|\log r_X(Z)|\mid X]<\infty$, and $E_\star|\log p_{\theta_\star}(X)|<\infty$. Define
$$
D_n^k=-\frac1n\sum_{i=1}^n E\!\left[\log\left(\frac1k\sum_{\ell=1}^k r_{X_i}(Z_i^\ell)\right)\middle|X_i\right].
$$
The normalized importance-weighted objective equals $n^{-1}\sum_i\log p_{\theta_\star}(X_i)-D_n^k$.

**Statement.** Prove that $D_n^k\to0$ almost surely as $n\wedge k\to\infty$, and hence that the normalized objective converges to $E_\star[\log p_{\theta_\star}(X)]$.

**Proof.**

Jensen's inequality gives $D_n^k\ge0$. First, if $U_\ell>0$ are i.i.d. with $EU_1=1$ and $E|\log U_1|<\infty$, then
$$
A_m:=\frac1m\sum_{\ell=1}^m\log U_\ell
\le B_m:=\log\left(\frac1m\sum_{\ell=1}^m U_\ell\right)
\le C_m:=\frac1m\sum_{\ell=1}^m U_\ell-1.
$$
The strong law gives $B_m\to0$ almost surely. Both $A_m$ and $C_m$ converge in $L^1$, so $|A_m|+|C_m|$ is uniformly integrable. Since $|B_m|\le|A_m|+|C_m|$, it follows that $EB_m\to0$.

Fix $m$ and write $k=mb+s$, with $0\le s<m$. Concavity of $\log$ bounds the log of the $k$-sample average below by the weighted average of the logs of the $b$ block averages of size $m$ and the $s$ remaining individual terms. Taking conditional expectations and averaging over $i$ gives
$$
-D_n^k\ge\frac{mb}{k}\frac1n\sum_i E[\log A_{i,m}\mid X_i]
+\frac{s}{k}\frac1n\sum_i E[\log r_{X_i}(Z_i)\mid X_i],
$$
where $A_{i,m}$ is a size-$m$ average. The strong law applies to both sums; the second coefficient tends to zero and the first tends to one. Hence, on a common probability-one event for all integers $m$,
$$
\liminf_{n\wedge k\to\infty}(-D_n^k)\ge
c_m:=E_\star E[\log A_{1,m}\mid X_1].
$$
Conditionally on $X_1=x$, the preliminary result gives $E[\log A_{1,m}\mid x]\to0$. Its absolute value is bounded by $E[|\log r_x(Z)|\mid x]+2$, so dominated convergence gives $c_m\to0$. Thus $\limsup D_n^k\le0$, and the result follows. The log-likelihood average converges by the strong law.

**Why this is a beautiful proof.** Fixed-size blocks separate the two limits in $n$ and $k$, while concavity of the logarithm controls the gap without a Taylor expansion or high-order moments.

### Proof 6 — Strong consistency without uniform convergence of the variational objective

**Available from:** 2026-11-30

**Source.** Chérief-Abdellatif, Douc, Doucet and Marival, [*On the asymptotics of importance weighted variational inference*](https://arxiv.org/abs/2501.08477), Theorem 1.

**Notation and admitted result.** Let $\Theta,\Phi$ be compact, $X_i$ i.i.d. under $P_\star$, and $\mathcal L(\theta)=E_\star[\log p_\theta(X)]$ have a unique maximizer $\theta_\star$, with $\mathcal L(\theta_\star)$ finite. Assume $\theta\mapsto p_\theta(x)$ is upper semicontinuous almost surely, $E_\star[\sup_\Theta\log^+p_\theta(X)]<\infty$, and the measurability and integrability conditions of the paper. Let $\tilde L_n^k(\theta,\varphi)$ be the importance-weighted objective and $(\tilde\theta_n^k,\tilde\varphi_n^k)$ a maximizer.

We use the two facts established in the paper: for all $\theta,\varphi,k$,
$$
\frac1n\tilde L_n^k(\theta,\varphi)\le\frac1n\sum_i\log p_\theta(X_i),
$$
and for every fixed $\varphi$, $n^{-1}\tilde L_n^k(\theta_\star,\varphi)\to\mathcal L(\theta_\star)$ almost surely as $n\wedge k\to\infty$.

**Statement.** Prove that $\tilde\theta_n^k\to\theta_\star$ almost surely as $n\wedge k\to\infty$.

**Proof.**

Fix a neighborhood $W$ of $\theta_\star$. For every $\theta_0\in\Theta\setminus W$, upper semicontinuity and the integrable upper envelope imply that a sufficiently small neighborhood $B$ of $\theta_0$ satisfies
$$
E_\star\!\left[\sup_{\theta\in B\cap\Theta}\log p_\theta(X)\right]
<\mathcal L(\theta_\star).
$$
This also permits the expectation on the left to be $-\infty$. Compactness provides finitely many such neighborhoods covering $\Theta\setminus W$.

The strong law, applied to each local supremum, and the universal upper bound yield
$$
\limsup_{n\wedge k\to\infty}
\sup_{(\theta,\varphi)\in(\Theta\setminus W)\times\Phi}
\frac1n\tilde L_n^k(\theta,\varphi)<\mathcal L(\theta_\star)
\quad\text{almost surely}.
$$
For any fixed $\varphi$, the objective at $(\theta_\star,\varphi)$ tends to $\mathcal L(\theta_\star)$. Eventually it is therefore strictly larger than the supremum outside $W$. Every maximizer must then have $\tilde\theta_n^k\in W$. Apply this to a countable neighborhood basis at $\theta_\star$.

**Why this is a beautiful proof.** A universal upper bound and convergence at one reference point replace uniform convergence of the variational objective. Compactness then turns local separation into global consistency without controlling the variational parameter.

### Proof 7 — Monotone minimization of an alpha-divergence

**Available from:** 2026-11-30

**Source.** K. Daudel, R. Douc and F. Roueff, [*Monotonic Alpha-divergence Minimisation for Variational Inference*](https://arxiv.org/abs/2103.05684), Proposition 1, Theorem 1 and Corollary 1.

**Notation.** Let $k(\theta,\cdot)>0$ be probability densities with respect to a $\sigma$-finite measure $\nu$, and let $p\ge0$ satisfy $0<\int p\,d\nu<\infty$. For $0\le\alpha<1$, put
$$
\Psi_\alpha(q)=\int p\,f_\alpha(q/p)\,d\nu,\qquad
f_0(u)=-\log u,\quad f_\alpha(u)=\frac{u^\alpha-1}{\alpha(\alpha-1)}
\quad(0<\alpha<1),
$$
with the boundary conventions of the paper. Assume the displayed integrals are well-defined and the initial divergence is finite. Write $k_n=k(\theta_n,\cdot)$ and $\varphi_n=k_n^\alpha p^{1-\alpha}$.

**Statement.** Prove that, if $\int\varphi_n\log(k_{n+1}/k_n)\,d\nu\ge0$, then $\Psi_\alpha(k_{n+1})\le\Psi_\alpha(k_n)$. Show that the condition holds when $\theta_{n+1}$ maximizes
$$
\int(\varphi_n+b_n k_n)\log\frac{k(\theta,\cdot)}{k_n}\,d\nu,
\qquad b_n\ge0.
$$

**Proof.**

For $0<\alpha<1$ and $u>0$, $\log(u^\alpha)\le u^\alpha-1$. Dividing by $\alpha(\alpha-1)<0$ reverses the inequality:
$$
\frac{u^\alpha-1}{\alpha(\alpha-1)}
\le\frac{\log u}{\alpha-1}.
$$
With $u=k_{n+1}/k_n$, this gives
$$
\Psi_\alpha(k_{n+1})-\Psi_\alpha(k_n)
\le\frac1{\alpha-1}\int\varphi_n\log\frac{k_{n+1}}{k_n}\,d\nu.
$$
For $\alpha=0$ the same relation is an equality. Since $\alpha-1<0$, the proposed condition proves monotonicity.

The maximized expression is zero at $\theta_n$, so its value at $\theta_{n+1}$ is nonnegative. Meanwhile
$$
\int k_n\log\frac{k_{n+1}}{k_n}\,d\nu
=-D_{\mathrm{KL}}(k_n\|k_{n+1})\le0.
$$
As $b_n\ge0$, the $\varphi_n$ term must be nonnegative, giving the required condition.

**Why this is a beautiful proof.** A single logarithmic inequality turns an alpha-power objective into an EM-like surrogate. A nonpositive relative-entropy term can then be added to regularize the update without sacrificing monotonicity.

### Proof 8 — Separating mixture weights from component updates

**Available from:** 2026-11-30

**Source.** Daudel, Douc and Roueff, [*Monotonic Alpha-divergence Minimisation for Variational Inference*](https://arxiv.org/abs/2103.05684), Theorem 2.

**Notation and admitted result.** Under the assumptions and boundary conventions of Proof 7, let $q_n=\sum_{j=1}^J\lambda_{j,n}k_{j,n}$, with strictly positive weights summing to one and strictly positive component densities. Put
$$
\varphi_{j,n}=k_{j,n}(q_n/p)^{\alpha-1}.
$$
Assume the integrals below are well-defined and $\Psi_\alpha(q_n)<\infty$. We use the majorization from Proof 7:
$$
\Psi_\alpha(q_{n+1})-\Psi_\alpha(q_n)
\le\int\frac{q_n^\alpha p^{1-\alpha}}{\alpha-1}
\log\frac{q_{n+1}}{q_n}\,d\nu.
$$

**Statement.** Suppose
$$
\sum_j\lambda_{j,n}\int\frac{\varphi_{j,n}}{\alpha-1}
\log\frac{\lambda_{j,n+1}}{\lambda_{j,n}}\,d\nu\le0,
\qquad
\sum_j\lambda_{j,n}\int\frac{\varphi_{j,n}}{\alpha-1}
\log\frac{k_{j,n+1}}{k_{j,n}}\,d\nu\le0.
$$
Prove that $\Psi_\alpha(q_{n+1})\le\Psi_\alpha(q_n)$.

**Proof.**

For fixed $y$ with positive mixture density, define
$$
w_j=\frac{\lambda_{j,n}k_{j,n}}{q_n},\qquad
r_j=\frac{\lambda_{j,n+1}k_{j,n+1}}{\lambda_{j,n}k_{j,n}}.
$$
Then $\sum_jw_j=1$ and $q_{n+1}/q_n=\sum_jw_jr_j$. Since $u\mapsto\log u/(\alpha-1)$ is convex, Jensen's inequality gives
$$
\frac1{\alpha-1}\log\frac{q_{n+1}}{q_n}
\le\sum_jw_j\frac{\log r_j}{\alpha-1}.
$$
Multiply by $q_n^\alpha p^{1-\alpha}$ and integrate. The identity
$w_jq_n^\alpha p^{1-\alpha}=\lambda_{j,n}\varphi_{j,n}$
turns the upper bound into the sum of the two assumed nonpositive expressions, because $\log r_j$ splits into a weight ratio and a component ratio. The admitted majorization completes the proof.

**Why this is a beautiful proof.** A carefully chosen set of Jensen weights transforms the logarithm of a ratio of mixtures into separate terms for weights and component parameters. The two types of update can therefore be designed independently while preserving descent.

### Proof 9 — Kac's formula from accessibility

**Available from:** 2026-11-30

**Source.** R. Douc, A. Durmus, A. Enfroy and J. Olsson, [*Boost your favorite MCMC sampler using Kac's theorem: the Kick-Kac teleportation algorithm*](https://arxiv.org/abs/2201.05002), Lemma 2.2 and Theorem 2.1.

**Notation and admitted result.** Let $P$ be a Markov kernel on $(E,\mathcal E)$ with invariant probability $\pi$. Let $\sigma_C=\inf\{k\ge1:X_k\in C\}$ and suppose $P_x(\sigma_C<\infty)>0$ for $\pi$-almost every $x$. We use the standard invariant-event result cited in the paper: for a shift-invariant event $A$, $P_{X_0}(A)=\mathbf1_A$ almost surely under the stationary chain.

**Statement.** For every nonnegative measurable $f$, prove
$$
\pi(f)=\int_C\pi(dx)\,E_x\left[\sum_{k=0}^{\sigma_C-1}f(X_k)\right]
=\int_C\pi(dx)\,E_x\left[\sum_{k=1}^{\sigma_C}f(X_k)\right].
$$

**Proof.**

Put $A=\{\sigma_C<\infty\}$. The shifted event is contained in $A$. Stationarity makes their probabilities equal, so $A$ is shift-invariant modulo null sets. The admitted result and accessibility imply $P_\pi(A)=1$; hence $P_x(\sigma_C<\infty)=1$ for $\pi$-almost every $x$.

For bounded nonnegative $f$, partition according to the last visit to $C$ among times $1,\ldots,n$, or no visit. By stationarity and the Markov property,
$$
\pi(f)=\int_C\pi(dx)\,
E_x\left[\sum_{k=0}^{n-1}f(X_k)\mathbf1_{\{\sigma_C>k\}}\right]
+E_\pi[f(X_n)\mathbf1_{\{\sigma_C>n\}}].
$$
The final term tends to zero, while monotone convergence gives the first excursion formula. Truncating $f$ extends it to all nonnegative measurable functions.

Let $\pi_C^0$ and $\pi_C^1$ denote the two excursion measures. The Markov property gives $\pi_C^1=\pi_C^0P$: the event $\{\sigma_C>k\}$ depends on the path through time $k$. Since $\pi_C^0=\pi$ and $\pi P=\pi$, the second formula follows.

**Why this is a beautiful proof.** Stationarity and accessibility ensure almost-sure return without irreducibility. Decomposing by the last visit then reconstructs the invariant measure from complete excursions away from $C$.

### Proof 10 — Why Kick-Kac teleportation preserves the target

**Available from:** 2026-11-30

**Source.** Douc, Durmus, Enfroy and Olsson, [*Boost your favorite MCMC sampler using Kac's theorem*](https://arxiv.org/abs/2201.05002), Proposition 3.2.

**Notation and admitted result.** Let $P$ preserve $\pi$, and let $C$ be $\pi$-accessible with $\pi(C)>0$. Put $\pi_C=\pi(\cdot\cap C)/\pi(C)$ and let $Q$ be a Markov kernel on $C$ preserving $\pi_C$. Let $\sigma_C=\inf\{k\ge1:X_k\in C\}$ and define, on $E\times C$,
$$
Rh(y,z)=\int_{C^c}P(y,dy')h(y',z)+P(y,C)\int_CQ(z,dz')h(z',z'),
$$
$$
\check\pi(h)=\int_C\pi(dx)\,E_x\left[\sum_{k=0}^{\sigma_C-1}h(X_k,x)\right].
$$
We use Kac's formula and the almost-sure finiteness of $\sigma_C$ under $\pi$, established in Proof 9.

**Statement.** Prove that the first marginal of $\check\pi$ is $\pi$ and that $\check\pi R=\check\pi$.

**Proof.**

Kac's formula immediately identifies the first marginal and shows that $\check\pi$ is a probability. For nonnegative $h$, split $\check\pi Rh$ into the $C^c$ transition term and the teleportation term. By the Markov property and Tonelli, the former is
$$
\int_C\pi(dx)\,E_x\left[\sum_{k=1}^{\sigma_C-1}h(X_k,x)\right].
$$
For the latter, each excursion has exactly one return to $C$, so
$$
E_x\left[\sum_{k=0}^{\sigma_C-1}P(X_k,C)\right]=1
$$
for $\pi$-almost every $x\in C$. Its contribution is therefore
$$
\int_C\pi(dx)\int_CQ(x,dz)h(z,z)=\int_C\pi(dz)h(z,z),
$$
using invariance of $\pi_C$. This is precisely the missing $k=0$ term of $\check\pi(h)$, proving invariance.

**Why this is a beautiful proof.** The proof counts an excursion's internal transitions and its single return separately. Invariance of the distribution on $C$ makes teleportation supply exactly the missing starting point of the next excursion.

### Proof 11 — Polynomial meeting-time tails imply moments

**Available from:** 2026-11-30

**Source.** R. Douc, P. E. Jacob, A. Lee and D. Vats, [*Solving the Poisson equation using coupled Markov chains*](https://arxiv.org/abs/2206.05691), Proposition 8.

**Statement.** Let $\tau$ be a nonnegative integer-valued meeting time for coupled chains started at $(x,y)$, and let $\kappa>1$. Suppose that for some $s>\kappa$ and nonnegative $\tilde C$ with $\pi\otimes\pi(\tilde C)<\infty$,
$$
P_{x,y}(\tau>t)\le\tilde C(x,y)(t+1)^{-s}
$$
for all integers $t\ge0$ and $\pi\otimes\pi$-almost every $(x,y)$. Prove $E_{\pi\otimes\pi}[\tau^\kappa]<\infty$.

**Proof.**

Tonelli's theorem gives the tail integral identity
$$
E[\tau^\kappa]=\int_0^\infty\kappa u^{\kappa-1}P(\tau>u)\,du.
$$
Integrating the assumed bound over the initial distribution and splitting the integral into $[i,i+1)$ yields
$$
E[\tau^\kappa]\le
\kappa\,(\pi\otimes\pi)(\tilde C)\sum_{i\ge0}(i+1)^{\kappa-s-1}<\infty.
$$
The series converges because $s>\kappa$. Conversely, for integer $t$, Markov's inequality gives $P_{x,y}(\tau>t)\le E_{x,y}[\tau^\kappa](t+1)^{-\kappa}$ whenever the moment is finite.

**Why this is a beautiful proof.** The tail integral turns a probabilistic moment question into the convergence of a familiar power series. It makes the precise gap between the tail exponent and the moment order transparent.

### Proof 12 — A reflection coupling reduced to one autoregression

**Available from:** 2026-11-30

**Source.** Douc, Jacob, Lee and Vats, [*Solving the Poisson equation using coupled Markov chains*](https://arxiv.org/abs/2206.05691), Lemma D.38.

**Notation.** Consider two Gaussian AR(1) chains with coefficient $\phi\in(0,1)$ and innovation standard deviation $\sigma>0$, started at $x_0,y_0$. At each step, use the maximal reflection coupling: with means $x=\phi X_{n-1}$, $y=\phi Y_{n-1}$ and $W\sim N(0,1)$, the chains meet at $x+\sigma W$ with conditional probability $1\wedge[\varphi((x-y)/\sigma+W)/\varphi(W)]$; otherwise their values are $x+\sigma W$ and $y-\sigma W$. After meeting they stay together. Here $\varphi$ is the standard normal density.

**Statement.** With $\tau=\inf\{n\ge1:X_n=Y_n\}$, $D_0=(x_0-y_0)/(2\sigma)$, $D_n=\phi D_{n-1}+W_n$ and $G(a,b)=(1-e^{-2\phi ab})_+$, show that
$$
P_{x_0,y_0}(\tau>n)=E_{D_0}\left[\prod_{i=0}^{n-1}G(D_i,D_{i+1})\right].
$$

**Proof.**

Construct a reflected candidate $Y'$ using the same independent innovations as $X$, but with their signs reversed. Before the meeting, $Y=Y'$. Conditional on the innovations, use independent Bernoulli decisions for the meeting attempts. The scaled difference $D_n=(X_n-Y'_n)/(2\sigma)$ satisfies $D_n=\phi D_{n-1}+W_n$.

At step $n$, the ratio in the acceptance probability is
$$
\frac{\varphi(2\phi D_{n-1}+W_n)}{\varphi(W_n)}
=\exp\{-2\phi D_{n-1}D_n\}.
$$
Conditional on the innovations, the probability of no meeting through time $n$ is the product of the individual rejection probabilities $(1-e^{-2\phi D_{i-1}D_i})_+$. Taking expectations proves the formula.

**Why this is a beautiful proof.** Reflection makes the difference of two coupled chains evolve as a single AR(1) process. The Gaussian density ratio then collapses to a simple exponential involving two consecutive values of that process.

### Proof 13 — A local geometric rate without global contraction

**Available from:** 2026-11-30

**Source.** R. Douc and S. Le Corff, [*Asymptotic convergence of iterative optimization algorithms*](https://arxiv.org/abs/2302.12544), Theorem 1 and Proposition 2.

**Notation and assumptions.** Let $\Theta\subset\mathbb R^q$ be convex, and suppose $\theta_{n+1}\in\arg\min_{\theta'\in\Theta}Q_{\theta_n}(\theta')$ and $\theta_n\to\theta_\star\in\Theta$. Assume $Q$ is continuous and $\partial_2Q$ is continuously differentiable near $(\theta_\star,\theta_\star)$. Set
$$
A_\star=\partial_{22}Q_{\theta_\star}(\theta_\star),\qquad
B_\star=-\partial_{12}Q_{\theta_\star}(\theta_\star),\qquad
V=\operatorname{span}\{\theta-\theta':\theta,\theta'\in\Theta\}.
$$
Assume $V\ne\{0\}$, $B_\star$ is symmetric, and $v^TA_\star v>|v^TB_\star v|$ for all nonzero $v\in V$. Let
$$
\widehat\rho_\star=\sup_{v\in V\setminus\{0\}}\frac{|v^TB_\star v|}{v^TA_\star v}.
$$
We use continuity of matrix inverse square roots on positive definite matrices, the spectral theorem for symmetric matrices, and equivalence of norms in finite dimensions.

**Statement.** Prove that $\widehat\rho_\star<1$ and, for every $\rho\in(\widehat\rho_\star,1)$, $\|\theta_n-\theta_\star\|_2=o(\rho^n)$.

**Proof.**

The quotient is continuous on the unit sphere of $V$ and strictly less than one there, so compactness gives $\widehat\rho_\star<1$. Continuity of $Q$ and convergence of the iterates show that $\theta_\star$ locally minimizes $Q_{\theta_\star}$ over $\Theta$.

Put $\Delta_n=\theta_n-\theta_\star$. Convexity supplies first-order variational inequalities at $\theta_{n+1}$ and $\theta_\star$. Choosing the other point as the comparison in each and subtracting gives
$$
\langle\partial_2Q_{\theta_n}(\theta_{n+1})-\partial_2Q_{\theta_n}(\theta_\star),\Delta_{n+1}\rangle
\le
\langle\partial_2Q_{\theta_\star}(\theta_\star)-\partial_2Q_{\theta_n}(\theta_\star),\Delta_{n+1}\rangle.
$$
Integral Taylor formulas write these differences as $A_n\Delta_{n+1}$ and $B_n\Delta_n$, with $A_n\to A_\star$ and $B_n\to B_\star$. Choose an orthonormal basis of $V$ and write tildes for the corresponding restricted matrices and coordinates. For large $n$, $\tilde A_n$ is positive definite, and
$$
\tilde\Delta_{n+1}^T\tilde A_n\tilde\Delta_{n+1}
\le\tilde\Delta_{n+1}^T\tilde B_n\tilde\Delta_n.
$$
By Cauchy–Schwarz in the $\tilde A_n$ norm,
$$
\|\tilde\Delta_{n+1}\|_{\tilde A_n}
\le\|\tilde A_n^{-1/2}\tilde B_n\tilde A_n^{-1/2}\|_{\rm op}
\|\tilde\Delta_n\|_{\tilde A_n}.
$$
The operator norm tends to $\widehat\rho_\star$ by the spectral theorem. The norms induced by $\tilde A_n$ converge uniformly to the fixed $\tilde A_\star$ norm. Hence, for any $\rho'\in(\widehat\rho_\star,1)$, the fixed norm contracts by a factor at most $\rho'$ eventually. Iteration gives $O((\rho')^n)$; choosing $\rho'<\rho$ proves the stated little-$o$ bound.

**Why this is a beautiful proof.** Subtracting two variational inequalities reveals a local contraction even when the algorithm is constrained and no global contraction is available. The rate is encoded by a generalized Rayleigh quotient on the feasible directions.

### Proof 14 — A lower bound on the asymptotic convergence rate

**Available from:** 2026-11-30

**Source.** Douc and Le Corff, [*Asymptotic convergence of iterative optimization algorithms*](https://arxiv.org/abs/2302.12544), Theorem 2.

**Notation and admitted results.** Use the assumptions and notation of Proof 13. Assume additionally that $\theta_\star\in\operatorname{ri}(\Theta)$ and that the sequence is not eventually equal to $\theta_\star$. Put
$$
\check\rho_\star=\inf_{v\in V\setminus\{0\}}\frac{|v^TB_\star v|}{v^TA_\star v}.
$$
We use the integral linearization and convergence $A_n\to A_\star$, $B_n\to B_\star$ from Proof 13, together with continuity of matrix inversion and equivalence of the induced norms.

**Statement.** Prove that $\check\rho_\star\in[0,1)$ and
$$
\liminf_{n\to\infty}\frac1n\log\|\theta_n-\theta_\star\|_2
\ge\log\check\rho_\star,
$$
with $\log0=-\infty$.

**Proof.**

We have $0\le\check\rho_\star\le\widehat\rho_\star<1$. The lower bound is trivial if $\check\rho_\star=0$. Otherwise, symmetry and the strict positivity of the quotient imply that $\tilde B_\star$ is definite and invertible on $V$.

Because $\theta_\star$ lies in the relative interior and $\theta_{n+1}\to\theta_\star$, both points are eventually in the relative interior. Their first-order conditions are equalities in every direction of $V$. The linearization from Proof 13 therefore yields
$$
\tilde A_n\tilde\Delta_{n+1}=\tilde B_n\tilde\Delta_n.
$$
For large $n$, let $T_n=\tilde A_n^{-1/2}\tilde B_n\tilde A_n^{-1/2}$. The equality implies
$$
\|\tilde\Delta_n\|_{\tilde A_n}
\le\|T_n^{-1}\|_{\rm op}\|\tilde\Delta_{n+1}\|_{\tilde A_n}.
$$
The symmetric limit $T_\star$ is definite, and its smallest absolute eigenvalue is $\check\rho_\star$. Thus $\|T_n^{-1}\|_{\rm op}\to1/\check\rho_\star$. Changing to the fixed $\tilde A_\star$ norm, for any $0<r<\check\rho_\star$ and all sufficiently large $n$,
$$
\|\tilde\Delta_{n+1}\|_{\tilde A_\star}\ge r\|\tilde\Delta_n\|_{\tilde A_\star}.
$$
The sequence is not eventually stationary, so a sufficiently late $\tilde\Delta_{n_0}$ is nonzero. Iteration gives $\|\tilde\Delta_n\|_{\tilde A_\star}\ge c r^n$ for some $c>0$. Take logarithms, divide by $n$, use equivalence of norms, and let $r\uparrow\check\rho_\star$.

**Why this is a beautiful proof.** Relative interior turns the previous variational inequality into an exact linear relation. Inverting that relation gives a lower rate bound, complementing the upper bound through the smallest generalized Rayleigh quotient.
